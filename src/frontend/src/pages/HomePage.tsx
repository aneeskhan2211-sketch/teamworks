import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Activity,
  AlertTriangle,
  Calendar,
  CheckSquare,
  Copy,
  FileText,
  FolderOpen,
  MessageSquare,
  Plus,
  Presentation,
  RefreshCw,
  StickyNote,
  Table2,
  Users,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type {
  Presentation as BackendPresentation,
  CalendarEvent,
  Document,
  Note,
  Sheet,
  Task,
} from "../backend.d";
import { EmptyState } from "../components/EmptyState";
import { useToast } from "../components/Toast";
import { useRole } from "../context/RoleContext";
import { useWorkspace } from "../context/WorkspaceContext";
import type { AppId } from "../context/WorkspaceContext";
import type { ActivityApp, ActivityItem } from "../hooks/useActivityFeed";
import { useActivityFeed } from "../hooks/useActivityFeed";
import { useBackend } from "../hooks/useBackend";
import { APP_COLORS } from "../utils/appColors";
import { toastMessage } from "../utils/errorHelpers";
import { getStoredProfile } from "../utils/seedData";
import { formatTime12, todayIso } from "./CalendarPage";

const FILE_ICONS: Record<string, React.ReactNode> = {
  document: <FileText size={14} style={{ color: APP_COLORS.documents }} />,
  sheet: <Table2 size={14} style={{ color: APP_COLORS.sheets }} />,
  note: <StickyNote size={14} style={{ color: APP_COLORS.notes }} />,
  presentation: (
    <Presentation size={14} style={{ color: APP_COLORS.presentations }} />
  ),
};

const APP_TILES: {
  id: AppId;
  label: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "documents",
    label: "Documents",
    icon: <FileText size={18} style={{ color: APP_COLORS.documents }} />,
  },
  {
    id: "sheets",
    label: "Sheets",
    icon: <Table2 size={18} style={{ color: APP_COLORS.sheets }} />,
  },
  {
    id: "presentations",
    label: "Presentations",
    icon: (
      <Presentation size={18} style={{ color: APP_COLORS.presentations }} />
    ),
  },
  {
    id: "tasks",
    label: "Tasks",
    icon: <CheckSquare size={18} style={{ color: APP_COLORS.tasks }} />,
  },
  {
    id: "calendar",
    label: "Calendar",
    icon: <Calendar size={18} style={{ color: APP_COLORS.calendar }} />,
  },
  {
    id: "chat",
    label: "Chat",
    icon: <MessageSquare size={18} style={{ color: APP_COLORS.chat }} />,
  },
  {
    id: "notes",
    label: "Notes",
    icon: <StickyNote size={18} style={{ color: APP_COLORS.notes }} />,
  },
];

const ACTIVITY_APP_ICONS: Record<ActivityApp, React.ReactNode> = {
  documents: <FileText size={12} />,
  tasks: <CheckSquare size={12} />,
  sheets: <Table2 size={12} />,
  notes: <StickyNote size={12} />,
  chat: <MessageSquare size={12} />,
  calendar: <Calendar size={12} />,
  presentations: <Presentation size={12} />,
  projects: <FileText size={12} />,
};

function formatRelative(iso: string): string {
  const now = Date.now();
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const diffMs = now - then;
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks === 1) return "1 week ago";
  return `${diffWeeks} weeks ago`;
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function HomeSkeleton() {
  return (
    <div className="flex-1 overflow-auto px-6 py-6 space-y-6">
      {/* Error banner slot — reserved height so content never shifts */}
      <div style={{ height: "44px" }} />
      {/* Greeting skeleton */}
      <div>
        <div className="h-6 w-56 rounded bg-muted animate-pulse mb-2" />
        <div className="h-3 w-72 rounded bg-muted animate-pulse opacity-60" />
      </div>
      {/* Stats skeleton */}
      <div className="grid grid-cols-3 gap-3">
        {["tasks", "files", "events"].map((k) => (
          <div key={k} className="bg-card rounded-xl border border-border p-4">
            <div className="h-3 w-20 rounded bg-muted animate-pulse mb-3" />
            <div className="h-8 w-10 rounded bg-muted animate-pulse" />
          </div>
        ))}
      </div>
      {/* Recent Files skeleton */}
      <div>
        <div className="h-4 w-24 rounded bg-muted animate-pulse mb-3" />
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          {["f1", "f2", "f3", "f4"].map((k) => (
            <div
              key={k}
              className="flex items-center gap-3 px-4 py-3 border-b border-border last:border-0"
            >
              <div className="w-5 h-5 rounded bg-muted animate-pulse flex-shrink-0" />
              <div className="flex-1 h-3 rounded bg-muted animate-pulse" />
              <div className="h-3 w-16 rounded bg-muted animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type RecentFile = {
  id: string;
  type: "document" | "sheet" | "note" | "presentation";
  title: string;
  updatedAtISO: string;
  appId: AppId;
};

type ProjectSummary = {
  id: string;
  name: string;
  description: string;
  color: string;
  progress: number;
  dueDate: string;
};

const SEED_PROJECTS: ProjectSummary[] = [
  {
    id: "proj-1",
    name: "Product Launch",
    description: "Q2 product launch for the core platform",
    color: APP_COLORS.documents,
    progress: 65,
    dueDate: "Apr 30, 2026",
  },
  {
    id: "proj-2",
    name: "Design System",
    description: "Unified component library and brand guidelines",
    color: APP_COLORS.sheets,
    progress: 40,
    dueDate: "May 15, 2026",
  },
  {
    id: "proj-3",
    name: "Q2 Planning",
    description: "Strategic objectives and quarterly roadmap",
    color: APP_COLORS.tasks,
    progress: 20,
    dueDate: "Apr 10, 2026",
  },
];

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function ActivityStrip({
  onViewAll,
  onItemClick,
}: {
  onViewAll: () => void;
  onItemClick: (item: ActivityItem) => void;
}) {
  const { items, isLoading } = useActivityFeed(5);

  if (isLoading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-card border border-border rounded-xl px-3 py-2.5 flex items-center gap-3 animate-pulse"
          >
            <div className="w-6 h-6 rounded-lg bg-muted flex-shrink-0" />
            <div className="flex-1 h-3 bg-muted rounded" />
            <div className="w-10 h-2.5 bg-muted rounded opacity-60" />
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <p className="text-xs text-muted-foreground italic px-1">
        No activity yet — start creating content across your workspace.
      </p>
    );
  }

  return (
    <div className="space-y-1.5">
      {items.map((item, idx) => {
        const appColor = APP_COLORS[item.app] ?? APP_COLORS.activity;
        const appBg = appColor.replace(/\)$/, " / 0.15)");
        return (
          <button
            key={item.id}
            type="button"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-border bg-card w-full text-left hover:bg-accent transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
            onClick={() => onItemClick(item)}
            data-ocid={`home.activity.item.${idx + 1}`}
          >
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: appBg, color: appColor }}
            >
              {ACTIVITY_APP_ICONS[item.app]}
            </div>
            <span className="flex-1 text-[12px] text-foreground truncate min-w-0">
              <span className="text-muted-foreground">{item.action} </span>
              <span className="font-medium">{item.resourceName}</span>
            </span>
            <span className="text-[11px] text-muted-foreground flex-shrink-0">
              {item.relativeTime}
            </span>
          </button>
        );
      })}
      <button
        type="button"
        onClick={onViewAll}
        className="w-full text-center text-xs font-medium text-primary hover:text-primary/80 transition-colors duration-150 pt-1 focus-visible:ring-2 focus-visible:ring-primary rounded"
        data-ocid="home.activity.view_all.button"
      >
        View all activity
      </button>
    </div>
  );
}

// ─── Backend error banner — reserved height, opacity fade, no layout shift ────

function BackendErrorBanner({
  visible,
  onRetry,
}: {
  visible: boolean;
  onRetry: () => void;
}) {
  return (
    // Reserve fixed height at all times — opacity fade on outer wrapper, no layout shift
    <div
      style={{
        height: "44px",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transition: "opacity 200ms ease",
      }}
      aria-live="polite"
    >
      <div
        className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border"
        style={{
          background: "oklch(0.97 0.03 85 / 0.6)",
          borderColor: "oklch(0.80 0.10 85)",
        }}
      >
        <AlertTriangle
          size={13}
          style={{ color: "oklch(0.60 0.14 75)", flexShrink: 0 }}
        />
        <span
          className="text-[12px] font-medium flex-1"
          style={{ color: "oklch(0.40 0.10 75)" }}
        >
          Workspace data is unavailable
        </span>
        <button
          type="button"
          onClick={onRetry}
          className="flex items-center gap-1 text-[12px] font-semibold transition-opacity duration-150 hover:opacity-70 focus-visible:ring-2 focus-visible:ring-primary rounded"
          style={{ color: "oklch(0.50 0.14 75)" }}
          data-ocid="home.error_banner.retry_button"
        >
          <RefreshCw size={11} />
          Try again
        </button>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { setActiveApp } = useWorkspace();
  const { backend: actor, isFetching } = useBackend();
  const { isAdmin } = useRole();
  const toast = useToast();
  const profile = getStoredProfile();
  const workspaceName = profile?.workspaceName ?? "Your Workspace";
  const displayName = profile?.displayName ?? "there";
  const today = todayIso();

  const [recentFiles, setRecentFiles] = useState<RecentFile[]>([]);
  const [todayEvents, setTodayEvents] = useState<CalendarEvent[]>([]);
  const [projects, setProjects] = useState<ProjectSummary[]>(SEED_PROJECTS);
  const [openTaskCount, setOpenTaskCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const retryCountRef = useRef(0);

  const load = useCallback(async () => {
    if (!actor || isFetching) return;
    setHasError(false);
    try {
      const [
        docs,
        notes,
        calEvents,
        backendProjects,
        sheets,
        presentations,
        tasks,
      ] = await Promise.all([
        actor.getDocuments(),
        actor.getNotes(),
        actor.getCalendarEvents(),
        actor.getProjects(),
        actor.getSheets(),
        actor.getPresentations(),
        actor.getTasks(),
      ]);

      const files: RecentFile[] = [
        ...docs.map((d: Document) => ({
          id: String(d.id),
          type: "document" as const,
          title: d.title,
          updatedAtISO: d.updatedAt,
          appId: "documents" as AppId,
        })),
        ...notes.map((n: Note) => ({
          id: String(n.id),
          type: "note" as const,
          title: n.title,
          updatedAtISO: n.updatedAt,
          appId: "notes" as AppId,
        })),
        ...sheets.map((s: Sheet) => ({
          id: String(s.id),
          type: "sheet" as const,
          title: s.title,
          updatedAtISO: s.updatedAt,
          appId: "sheets" as AppId,
        })),
        ...presentations.map((p: BackendPresentation) => ({
          id: String(p.id),
          type: "presentation" as const,
          title: p.title,
          updatedAtISO: p.updatedAt,
          appId: "presentations" as AppId,
        })),
      ]
        .sort(
          (a, b) =>
            new Date(b.updatedAtISO).getTime() -
            new Date(a.updatedAtISO).getTime(),
        )
        .slice(0, 8);

      setRecentFiles(files);
      setTodayEvents(calEvents.filter((e) => e.date === today));
      setOpenTaskCount(
        (tasks as Task[]).filter(
          (t) => t.status === "todo" || t.status === "inProgress",
        ).length,
      );

      if (backendProjects.length > 0) {
        setProjects(
          backendProjects.slice(0, 3).map((p) => ({
            ...p,
            progress: Number(p.progress),
          })),
        );
      }
      setHasError(false);
      setIsLoading(false);
    } catch (err) {
      setHasError(true);
      setIsLoading(false);
      toast.error(toastMessage(err, "load workspace data"), {
        category: "polling-home",
      });
    }
  }, [actor, isFetching, today, toast]);

  useEffect(() => {
    load();
  }, [load]);

  const handleRetry = useCallback(() => {
    retryCountRef.current += 1;
    load();
  }, [load]);

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Scrollable content */}
      {isLoading ? (
        <HomeSkeleton />
      ) : (
        <div className="flex-1 min-w-0 w-full px-4 md:px-6 py-6 space-y-6">
          {/* Backend error banner — reserved height, opacity-fade, zero layout shift */}
          <BackendErrorBanner visible={hasError} onRetry={handleRetry} />

          {/* Greeting — no emoji, clean text only */}
          <div>
            <h2 className="text-[20px] font-bold text-foreground">
              {getGreeting()},{" "}
              <span className="font-semibold">{displayName.split(" ")[0]}</span>
            </h2>
            <p className="text-[13px] text-muted-foreground mt-0.5">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}{" "}
              &mdash; {"Here\u2019s what\u2019s happening in"} {workspaceName}.
            </p>
          </div>

          {/* Workspace banner — subtle card matching stat card style */}
          <div
            className="bg-card rounded-lg border border-border p-4 flex items-center justify-between"
            data-ocid="home.workspace_banner.card"
          >
            <div>
              <div className="font-semibold text-[14px] text-foreground">
                {workspaceName}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                Workspace
              </div>
            </div>
            <div className="flex items-center gap-2">
              {isAdmin && (
                <>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted hover:bg-muted/80 transition-colors duration-150 text-muted-foreground text-xs font-medium focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 border border-border"
                    onClick={() =>
                      navigator.clipboard?.writeText(window.location.href)
                    }
                    data-ocid="home.copy_invite.button"
                  >
                    <Copy size={11} />
                    Copy invite
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveApp("people")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted hover:bg-muted/80 transition-colors duration-150 text-muted-foreground text-xs font-medium focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 border border-border"
                    data-ocid="home.manage_team.button"
                  >
                    <Users size={11} />
                    Manage team
                  </button>
                </>
              )}
              <Badge variant="secondary" className="text-xs font-medium">
                {isAdmin ? "Admin" : "Member"}
              </Badge>
            </div>
          </div>

          {/* Quick Stats — show dash when backend unavailable, real count otherwise */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div
              className="bg-card rounded-xl border border-border p-4"
              data-ocid="home.stats.open_tasks.card"
            >
              <div className="flex items-center gap-2 mb-2">
                <CheckSquare size={14} style={{ color: APP_COLORS.tasks }} />
                <span className="text-xs text-muted-foreground font-medium">
                  Open tasks
                </span>
              </div>
              <div
                className="text-2xl font-bold"
                style={{ color: APP_COLORS.tasks }}
              >
                {hasError ? "—" : (openTaskCount ?? 0)}
              </div>
            </div>
            <div
              className="bg-card rounded-xl border border-border p-4"
              data-ocid="home.stats.recent_docs.card"
            >
              <div className="flex items-center gap-2 mb-2">
                <FileText size={14} style={{ color: APP_COLORS.documents }} />
                <span className="text-xs text-muted-foreground font-medium">
                  Recent files
                </span>
              </div>
              <div
                className="text-2xl font-bold"
                style={{ color: APP_COLORS.documents }}
              >
                {hasError ? "—" : recentFiles.length}
              </div>
            </div>
            <div
              className="bg-card rounded-xl border border-border p-4"
              data-ocid="home.stats.today_events.card"
            >
              <div className="flex items-center gap-2 mb-2">
                <Calendar size={14} style={{ color: APP_COLORS.calendar }} />
                <span className="text-xs text-muted-foreground font-medium">
                  Today's events
                </span>
              </div>
              <div
                className="text-2xl font-bold"
                style={{ color: APP_COLORS.calendar }}
              >
                {hasError ? "—" : todayEvents.length}
              </div>
            </div>
          </div>

          {/* Recent Files */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-[15px] text-foreground">
                Recent files
              </h2>
              <button
                type="button"
                onClick={() => setActiveApp("documents")}
                className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 rounded"
                data-ocid="home.new_document.header_button"
              >
                <Plus size={13} />
                New
              </button>
            </div>
            <div className="bg-card rounded-xl border border-border overflow-hidden min-h-[120px]">
              {recentFiles.length === 0 ? (
                <EmptyState
                  icon={<FolderOpen size={18} />}
                  heading="No recent files"
                  subtext="Create a document, note, or sheet to get started."
                  action={
                    <button
                      type="button"
                      onClick={() => setActiveApp("documents")}
                      className="text-[12px] font-medium px-3 py-1.5 rounded-lg bg-primary text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      data-ocid="home.create_document.button"
                    >
                      New Document
                    </button>
                  }
                  data-ocid="home.files.empty_state"
                />
              ) : (
                recentFiles.map((file, idx) => (
                  <button
                    type="button"
                    key={file.id}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 transition-colors duration-150 cursor-pointer w-full text-left hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
                      idx < recentFiles.length - 1
                        ? "border-b border-border"
                        : "",
                    )}
                    onClick={() => setActiveApp(file.appId)}
                    data-ocid={`home.file.item.${idx + 1}`}
                  >
                    <span className="flex-shrink-0">
                      {FILE_ICONS[file.type]}
                    </span>
                    <span className="flex-1 text-[13px] text-foreground font-medium truncate min-w-0">
                      {file.title}
                    </span>
                    <Badge
                      variant="secondary"
                      className="text-[10px] px-1.5 py-0.5 font-medium flex-shrink-0 capitalize"
                    >
                      {file.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex-shrink-0">
                      {formatRelative(file.updatedAtISO)}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Projects + Apps */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-6">
            {/* My Projects */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold text-[15px] text-foreground">
                  My projects
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveApp("projects")}
                  className="text-xs font-medium text-primary hover:text-primary/80 transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 rounded"
                  data-ocid="home.projects.link"
                >
                  View all
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {projects.map((project, idx) => (
                  <div
                    key={project.id}
                    className="bg-card rounded-xl border border-border p-4 hover:shadow-sm transition-shadow duration-150 cursor-pointer"
                    style={{
                      borderLeft: `4px solid ${project.color}`,
                    }}
                    data-ocid={`home.project.item.${idx + 1}`}
                  >
                    <div className="font-semibold text-[13px] text-foreground mb-1">
                      {project.name}
                    </div>
                    <div className="text-xs text-muted-foreground mb-3 line-clamp-1">
                      {project.description}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                        <span>Progress</span>
                        <span>{project.progress}%</span>
                      </div>
                      <div className="h-1 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${project.progress}%`,
                            background: project.color,
                            transition: "width 200ms ease",
                          }}
                        />
                      </div>
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-2">
                      Due {project.dueDate}
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setActiveApp("projects")}
                  className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border p-4 transition-colors duration-150 hover:border-primary/40 hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                  data-ocid="home.new_project.button"
                >
                  <Plus size={16} className="text-muted-foreground mb-1" />
                  <span className="text-[12px] text-muted-foreground">
                    New project
                  </span>
                </button>
              </div>
            </div>

            {/* Apps grid */}
            <div>
              <h2 className="font-semibold text-[15px] text-foreground mb-3">
                Apps
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {APP_TILES.map((app) => (
                  <button
                    type="button"
                    key={app.id}
                    onClick={() => setActiveApp(app.id)}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl border border-border hover:bg-accent transition-colors duration-150 text-center focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                    data-ocid={`home.app_tile.${app.id}.button`}
                  >
                    {app.icon}
                    <span className="text-[11px] font-semibold text-foreground">
                      {app.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Today's Events */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calendar size={14} style={{ color: APP_COLORS.calendar }} />
              <h2 className="font-semibold text-[15px] text-foreground">
                Today
              </h2>
            </div>
            {todayEvents.length === 0 ? (
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card"
                data-ocid="home.today_events.empty_state"
              >
                <span className="text-xs text-muted-foreground italic">
                  No events today — a clear day ahead.
                </span>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {todayEvents.map((ev) => (
                  <button
                    type="button"
                    key={ev.id}
                    onClick={() => setActiveApp("calendar")}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl border border-border hover:shadow-sm transition-shadow duration-150 bg-card text-left focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                    data-ocid="home.today_event.button"
                  >
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: ev.color }}
                    />
                    <span className="text-[13px] font-medium text-foreground">
                      {ev.title}
                    </span>
                    {ev.startTime && (
                      <span className="text-xs text-muted-foreground">
                        {formatTime12(ev.startTime)}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Recent Activity */}
          <div data-ocid="home.activity.section">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Activity size={14} className="text-muted-foreground" />
                <h2 className="font-semibold text-[15px] text-foreground">
                  Recent activity
                </h2>
              </div>
            </div>
            <ActivityStrip
              onViewAll={() => setActiveApp("activity")}
              onItemClick={(item) => setActiveApp(item.app)}
            />
          </div>

          {/* Footer */}
          <footer className="pt-4 pb-2 text-center">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} TeamWorks. Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors duration-150"
              >
                caffeine.ai
              </a>
            </p>
          </footer>
        </div>
      )}
    </div>
  );
}
