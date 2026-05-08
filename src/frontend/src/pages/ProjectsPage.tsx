import { cn } from "@/lib/utils";
import {
  Calendar,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  FileText,
  FolderOpen,
  Plus,
  Presentation,
  StickyNote,
  Table2,
  Users,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type {
  Presentation as BackendPresentation,
  CalendarEvent,
  Document,
  Note,
  Project,
  Sheet,
  Task,
} from "../backend.d";
import { BadgeChip } from "../components/BadgeChip";
import { EmptyState } from "../components/EmptyState";
import { SectionHeader } from "../components/SectionHeader";
import { useToast } from "../components/Toast";
import { useRole } from "../context/RoleContext";
import type { TeamRole } from "../context/RoleContext";
import { type AppId, useWorkspace } from "../context/WorkspaceContext";
import { useIsMobile } from "../hooks/use-mobile";
import { useBackend } from "../hooks/useBackend";
import { AUTHOR_COLORS, PROJECT_SEED_COLORS } from "../utils/appColors";
import { toastMessage } from "../utils/errorHelpers";
import { getInitials } from "../utils/text";

type SectionItem = {
  id: string;
  title: string;
  meta: string;
  priority?: "high" | "medium" | "low";
};

type ProjectSection = {
  id: string;
  label: string;
  icon: React.ReactNode;
  accentClass: string;
  items: SectionItem[];
};

type ProjectMeta = Omit<Project, "progress"> & { progress: number };

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function ProjectsSkeleton() {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="w-[280px] flex-shrink-0 border-r border-border bg-card py-2">
        {["p1", "p2", "p3", "p4"].map((k) => (
          <div key={k} className="flex items-center gap-2.5 px-4 py-2.5">
            <div className="w-2 h-2 rounded-full bg-muted animate-pulse flex-shrink-0" />
            <div className="h-3 rounded bg-muted animate-pulse flex-1" />
          </div>
        ))}
      </div>
      <div className="flex-1 px-6 py-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-muted animate-pulse" />
          <div>
            <div className="h-5 w-40 rounded bg-muted animate-pulse mb-1" />
            <div className="h-3 w-56 rounded bg-muted animate-pulse" />
          </div>
        </div>
        <div className="bg-card rounded-xl border border-border p-4 mb-5">
          <div className="h-3 w-20 rounded bg-muted animate-pulse mb-3" />
          <div className="h-1.5 rounded-full bg-muted animate-pulse" />
        </div>
        {["s1", "s2", "s3"].map((k) => (
          <div
            key={k}
            className="bg-card rounded-xl border border-border mb-3 p-4"
          >
            <div className="h-3 w-24 rounded bg-muted animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}

function buildSections(
  tasks: Task[],
  docs: Document[],
  notes: Note[],
  sheets: Sheet[],
  presentations: BackendPresentation[],
  calendarEvents: CalendarEvent[],
  projectId: string,
): ProjectSection[] {
  const projectTasks = tasks
    .filter((t) => !projectId || t.projectId === projectId)
    .map((t) => ({
      id: t.id,
      title: t.title,
      meta: t.priority,
      priority: t.priority as "high" | "medium" | "low",
    }));

  const projectDocs = docs
    .filter((d) => !projectId || d.projectId === projectId)
    .map((d) => ({ id: d.id, title: d.title, meta: d.updatedAt }));

  const projectNotes = notes
    .filter((n) => !projectId || n.projectId === projectId)
    .map((n) => ({ id: n.id, title: n.title, meta: n.updatedAt }));

  const projectSheets = sheets
    .filter((s) => !projectId || s.projectId === projectId)
    .map((s) => ({ id: s.id, title: s.title, meta: s.updatedAt }));

  const projectPresentations = presentations
    .filter((p) => !projectId || p.projectId === projectId)
    .map((p) => ({ id: p.id, title: p.title, meta: p.updatedAt }));

  const projectEvents = calendarEvents
    .filter((e) => !projectId || e.projectId === projectId)
    .map((e) => ({ id: e.id, title: e.title, meta: e.date }));

  return [
    {
      id: "documents",
      label: "Documents",
      icon: <FileText size={13} />,
      accentClass: "text-blue-500",
      items: projectDocs,
    },
    {
      id: "sheets",
      label: "Sheets",
      icon: <Table2 size={13} />,
      accentClass: "text-emerald-500",
      items: projectSheets,
    },
    {
      id: "presentations",
      label: "Presentations",
      icon: <Presentation size={13} />,
      accentClass: "text-orange-500",
      items: projectPresentations,
    },
    {
      id: "tasks",
      label: "Tasks",
      icon: <CheckSquare size={13} />,
      accentClass: "text-red-500",
      items: projectTasks,
    },
    {
      id: "calendar",
      label: "Calendar",
      icon: <Calendar size={13} />,
      accentClass: "text-sky-500",
      items: projectEvents,
    },
    {
      id: "notes",
      label: "Notes",
      icon: <StickyNote size={13} />,
      accentClass: "text-yellow-500",
      items: projectNotes,
    },
  ];
}

const SEED_PROJECTS: ProjectMeta[] = [
  {
    id: "proj-1",
    name: "Product Launch",
    description: "Q2 product launch for the core platform",
    color: PROJECT_SEED_COLORS[0],
    progress: 65,
    dueDate: "Apr 30, 2026",
  },
  {
    id: "proj-2",
    name: "Design System",
    description: "Unified component library and brand guidelines",
    color: PROJECT_SEED_COLORS[1],
    progress: 40,
    dueDate: "May 15, 2026",
  },
  {
    id: "proj-3",
    name: "Q2 Planning",
    description: "Strategic objectives and quarterly roadmap",
    color: PROJECT_SEED_COLORS[2],
    progress: 20,
    dueDate: "Apr 10, 2026",
  },
  {
    id: "proj-shared",
    name: "Shared",
    description: "Team guidelines, templates, and reference documents",
    color: PROJECT_SEED_COLORS[3],
    progress: 80,
    dueDate: "Ongoing",
  },
];

const ROLE_OPTIONS: Array<{ value: TeamRole; label: string }> = [
  { value: "owner", label: "Owner" },
  { value: "admin", label: "Admin" },
  { value: "member", label: "Member" },
  { value: "viewer", label: "Viewer" },
];

type TeamMember = {
  id: string;
  name: string;
  colorIndex: number;
  isYou: boolean;
  projectRoles: Record<string, TeamRole>;
};

const TEAM_MEMBERS: TeamMember[] = [
  { id: "m-1", name: "You", colorIndex: 0, isYou: true, projectRoles: {} },
  {
    id: "m-2",
    name: "Alex Chen",
    colorIndex: 1,
    isYou: false,
    projectRoles: {
      "proj-1": "owner",
      "proj-2": "admin",
      "proj-3": "admin",
      "proj-shared": "admin",
    },
  },
  {
    id: "m-3",
    name: "Jordan Lee",
    colorIndex: 2,
    isYou: false,
    projectRoles: {
      "proj-1": "member",
      "proj-2": "owner",
      "proj-3": "member",
      "proj-shared": "member",
    },
  },
  {
    id: "m-4",
    name: "Sam Rivera",
    colorIndex: 3,
    isYou: false,
    projectRoles: {
      "proj-1": "viewer",
      "proj-2": "member",
      "proj-3": "owner",
      "proj-shared": "viewer",
    },
  },
];

const PRIORITY_BADGE_VARIANT: Record<
  "high" | "medium" | "low",
  "priority-high" | "priority-medium" | "priority-low"
> = {
  high: "priority-high",
  medium: "priority-medium",
  low: "priority-low",
};

export default function ProjectsPage() {
  const { canEdit, canManagePeople } = useRole();
  const { setActiveApp, setActiveProjectId, projectRoles, setProjectRole } =
    useWorkspace();
  const { backend: actor, isFetching } = useBackend();
  const toast = useToast();
  const isMobile = useIsMobile();

  const [projects, setProjects] = useState<ProjectMeta[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [docs, setDocs] = useState<Document[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [sheets, setSheets] = useState<Sheet[]>([]);
  const [presentations, setPresentations] = useState<BackendPresentation[]>([]);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selected, setSelected] = useState<ProjectMeta | null>(null);
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(
    new Set(),
  );
  const [progressMap, setProgressMap] = useState<Map<string, number>>(
    new Map(),
  );

  const [creatingProject, setCreatingProject] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");
  const newProjectInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const [
          backendProjects,
          backendTasks,
          backendDocs,
          backendNotes,
          backendSheets,
          backendPresentations,
          backendCalendarEvents,
        ] = await Promise.all([
          actor!.getProjects(),
          actor!.getTasks(),
          actor!.getDocuments(),
          actor!.getNotes(),
          actor!.getSheets(),
          actor!.getPresentations(),
          actor!.getCalendarEvents(),
        ]);
        if (!cancelled) {
          const enrichedProjects: ProjectMeta[] =
            backendProjects.length > 0
              ? backendProjects.map((p) => ({
                  ...p,
                  progress: Number(p.progress),
                }))
              : SEED_PROJECTS;
          setProjects(enrichedProjects);
          setTasks(backendTasks);
          setDocs(backendDocs);
          setNotes(backendNotes);
          setSheets(backendSheets);
          setPresentations(backendPresentations);
          setCalendarEvents(backendCalendarEvents);
          setSelected(enrichedProjects[0] ?? null);

          // Auto-calculate progress from task completion
          const pMap = new Map<string, number>();
          await Promise.all(
            enrichedProjects.map(async (p) => {
              try {
                const pct = await actor!.calculateProjectProgress(p.id);
                pMap.set(p.id, Number(pct));
              } catch {
                // fallback: calculate locally from tasks
                const projTasks = backendTasks.filter(
                  (t) => t.projectId === p.id,
                );
                const total = projTasks.length;
                const done = projTasks.filter(
                  (t) => t.status === "done",
                ).length;
                pMap.set(
                  p.id,
                  total > 0 ? Math.round((done / total) * 100) : p.progress,
                );
              }
            }),
          );
          if (!cancelled) setProgressMap(pMap);
          setIsLoading(false);
        }
      } catch (err) {
        toast.error(toastMessage(err, "load projects"), {
          category: "polling-projects",
        });
        if (!cancelled) {
          setProjects(SEED_PROJECTS);
          setSelected(SEED_PROJECTS[0] ?? null);
          setIsLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, toast]);

  useEffect(() => {
    if (creatingProject) {
      setTimeout(() => newProjectInputRef.current?.focus(), 50);
    }
  }, [creatingProject]);

  const handleSelectProject = (project: ProjectMeta) => {
    setSelected(project);
    setActiveProjectId(project.id);
  };

  const toggleSection = (sectionId: string) => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      return next;
    });
  };

  const handleCreateProject = async () => {
    const name = newProjectName.trim();
    if (!name || !actor) return;
    const newProject: ProjectMeta = {
      id: `proj-${Date.now()}`,
      name,
      description: "",
      color: PROJECT_SEED_COLORS[0],
      progress: 0,
      dueDate: "TBD",
    };
    setProjects((prev) => [newProject, ...prev]);
    setProgressMap((prev) => {
      const next = new Map(prev);
      next.set(newProject.id, 0);
      return next;
    });
    setCreatingProject(false);
    setNewProjectName("");
    setSelected(newProject);
    setActiveProjectId(newProject.id);
    try {
      await actor.createProject({
        id: newProject.id,
        name: newProject.name,
        description: newProject.description,
        color: newProject.color,
        progress: BigInt(newProject.progress),
        dueDate: newProject.dueDate,
      });
    } catch (err) {
      toast.error(toastMessage(err, "create project"));
    }
  };

  const cancelCreatingProject = () => {
    setCreatingProject(false);
    setNewProjectName("");
  };

  const sections = selected
    ? buildSections(
        tasks,
        docs,
        notes,
        sheets,
        presentations,
        calendarEvents,
        selected.id,
      )
    : [];

  // Calculate progress from tasks for currently selected project
  const getProjectProgress = (projectId: string): number => {
    if (progressMap.has(projectId)) return progressMap.get(projectId)!;
    const projTasks = tasks.filter((t) => t.projectId === projectId);
    const total = projTasks.length;
    const done = projTasks.filter((t) => t.status === "done").length;
    return total > 0 ? Math.round((done / total) * 100) : 0;
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Action bar — no page title, topbar is source of truth */}
      {canEdit && !isLoading && (
        <div className="flex items-center justify-end px-6 py-2 border-b border-border flex-shrink-0">
          <button
            type="button"
            onClick={() => setCreatingProject(true)}
            className="h-8 px-3 rounded-lg text-[13px] font-medium flex items-center gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-150"
            data-ocid="projects.new.button"
          >
            <Plus size={13} /> New Project
          </button>
        </div>
      )}

      {isLoading ? (
        <ProjectsSkeleton />
      ) : (
        <div className="flex flex-1 overflow-hidden">
          {/* Left panel — project list. On mobile, hidden when project detail is open */}
          <div
            className={cn(
              "flex-shrink-0 flex flex-col border-r border-border bg-card",
              isMobile && selected
                ? "hidden"
                : isMobile
                  ? "w-full"
                  : "w-[280px]",
            )}
          >
            <div className="flex-1 overflow-y-auto py-1">
              {/* Inline creation row — CSS grid collapsible: zero layout shift.
                  grid-template-rows: 0fr → 1fr collapses/expands without reflow.
                  Opacity fades content simultaneously. */}
              <div
                className={`collapsible-grid${creatingProject ? " is-open" : ""}`}
                data-ocid="projects.new_project.panel"
              >
                <div className="collapsible-inner">
                  <div>
                    <div className="px-3 py-2 flex items-center gap-1.5 border-b border-border">
                      <input
                        ref={newProjectInputRef}
                        value={newProjectName}
                        onChange={(e) => setNewProjectName(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleCreateProject();
                          if (e.key === "Escape") cancelCreatingProject();
                        }}
                        placeholder="Project name"
                        className="flex-1 h-7 px-2 text-[13px] border border-border rounded-md outline-none focus:border-primary/50 bg-background"
                        data-ocid="projects.new_project.input"
                      />
                      <button
                        type="button"
                        onClick={handleCreateProject}
                        disabled={!newProjectName.trim()}
                        className="w-7 h-7 rounded-md flex items-center justify-center bg-primary text-primary-foreground disabled:opacity-40 transition-colors duration-150"
                        data-ocid="projects.new_project.confirm_button"
                      >
                        <Check size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={cancelCreatingProject}
                        className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors duration-150"
                        data-ocid="projects.new_project.cancel_button"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {projects.length === 0 ? (
                <EmptyState
                  icon={<FolderOpen size={18} />}
                  heading="No projects yet"
                  subtext="Create your first project to get started."
                  data-ocid="projects.list.empty_state"
                />
              ) : (
                projects.map((project, idx) => {
                  const myRole = projectRoles[project.id];
                  const isActive = selected?.id === project.id;
                  return (
                    <button
                      type="button"
                      key={project.id}
                      onClick={() => handleSelectProject(project)}
                      className={cn(
                        "w-full text-left flex items-center gap-3 px-4 py-3 border-b border-border last:border-0 transition-colors duration-150",
                        // Active project: left accent bar (3px primary)
                        isActive
                          ? "bg-accent border-l-[3px] border-l-primary"
                          : "hover:bg-accent border-l-[3px] border-l-transparent",
                      )}
                      data-ocid={`projects.project.item.${idx + 1}`}
                    >
                      {/* Project color dot — inline style allowed for dynamic color only */}
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ background: project.color }}
                      />
                      <span className="flex-1 text-sm font-semibold text-foreground truncate">
                        {project.name}
                      </span>
                      {project.dueDate && (
                        <span className="text-xs text-muted-foreground ml-auto flex-shrink-0">
                          {project.dueDate}
                        </span>
                      )}
                      {myRole && (
                        <BadgeChip
                          variant={`role-${myRole}` as `role-${TeamRole}`}
                        >
                          {myRole.charAt(0).toUpperCase() + myRole.slice(1)}
                        </BadgeChip>
                      )}
                    </button>
                  );
                })
              )}

              {canEdit && (
                <button
                  type="button"
                  onClick={() => setCreatingProject(true)}
                  className="w-full text-left px-4 py-2.5 flex items-center gap-2.5 text-muted-foreground hover:text-primary hover:bg-accent transition-colors duration-150"
                  data-ocid="projects.new_project.button"
                >
                  <Plus size={13} />
                  <span className="text-[13px]">New Project</span>
                </button>
              )}
            </div>
          </div>

          {/* Right panel — project detail. On mobile, full-width when a project is selected */}
          {selected ? (
            <div
              className={cn(
                "flex flex-col h-full overflow-y-auto flex-1",
                isMobile ? "w-full" : "",
              )}
            >
              {/* Mobile back button */}
              {isMobile && (
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-150"
                    data-ocid="projects.mobile_back.button"
                  >
                    <ChevronRight size={16} className="rotate-180" />
                    Projects
                  </button>
                </div>
              )}
              <div className="p-4 md:p-6 flex flex-col gap-6">
                {/* Project top card */}
                <div className="bg-card border border-border rounded-lg p-5 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-muted flex-shrink-0">
                      <FolderOpen size={16} className="text-muted-foreground" />
                    </div>
                    <div>
                      {/* Project name: text-base font-semibold */}
                      <h2 className="text-base font-semibold text-foreground">
                        {selected.name}
                      </h2>
                      {selected.description && (
                        <p className="text-sm text-muted-foreground">
                          {selected.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Progress bar — auto-calculated from task completion */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Progress
                      </span>
                      <span className="text-xs font-semibold text-foreground">
                        {getProjectProgress(selected.id)}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden mt-2">
                      <div
                        className="bg-primary h-full"
                        style={{
                          width: `${getProjectProgress(selected.id)}%`,
                        }}
                      />
                    </div>
                    {(() => {
                      const total = tasks.filter(
                        (t) => t.projectId === selected.id,
                      ).length;
                      const done = tasks.filter(
                        (t) =>
                          t.projectId === selected.id && t.status === "done",
                      ).length;
                      return (
                        <p className="text-xs text-muted-foreground mt-2">
                          {total > 0 ? `${done} of ${total} tasks done · ` : ""}
                          Due {selected.dueDate}
                        </p>
                      );
                    })()}
                  </div>
                </div>

                {/* Team Access card */}
                <div
                  className="bg-card border border-border rounded-lg p-4"
                  data-ocid="projects.team_access.card"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Users size={13} className="text-muted-foreground" />
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Team Access
                    </span>
                    {canManagePeople && (
                      <BadgeChip variant="role-admin" className="ml-auto">
                        Can manage
                      </BadgeChip>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    {TEAM_MEMBERS.map((member, idx) => {
                      const memberRole: TeamRole = member.isYou
                        ? (projectRoles[selected.id] ?? "member")
                        : (member.projectRoles[selected.id] ?? "member");
                      const avatarColor =
                        AUTHOR_COLORS[member.colorIndex % AUTHOR_COLORS.length];

                      return (
                        <div
                          key={member.id}
                          className="flex items-center gap-3 py-1.5"
                          data-ocid={`projects.team_access.item.${idx + 1}`}
                        >
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center text-white font-semibold text-[10px] flex-shrink-0"
                            style={{ background: avatarColor }}
                          >
                            {getInitials(member.name)}
                          </div>
                          <span className="flex-1 text-sm text-foreground">
                            {member.name}
                            {member.isYou && (
                              <span className="ml-1.5 text-[10px] px-1 py-0.5 rounded bg-muted text-muted-foreground font-normal">
                                You
                              </span>
                            )}
                          </span>
                          {canManagePeople && member.isYou ? (
                            <select
                              value={memberRole}
                              onChange={(e) =>
                                setProjectRole(
                                  selected.id,
                                  e.target.value as TeamRole,
                                )
                              }
                              className="text-xs px-2 py-1 rounded-md border border-border bg-background text-foreground outline-none cursor-pointer transition-colors duration-150 hover:border-primary/50"
                              data-ocid="projects.team_access.your_role.select"
                            >
                              {ROLE_OPTIONS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>
                          ) : (
                            // All role badges use BadgeChip with role-* variant
                            <BadgeChip
                              variant={
                                `role-${memberRole}` as `role-${TeamRole}`
                              }
                            >
                              {memberRole.charAt(0).toUpperCase() +
                                memberRole.slice(1)}
                            </BadgeChip>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Content sections */}
                <div className="flex flex-col gap-3">
                  {/* Section header using SectionHeader component */}
                  <SectionHeader
                    title="Project Content"
                    subtitle={`All files and tasks in ${selected.name}`}
                  />
                  {sections.map((section) => {
                    const isCollapsed = collapsedSections.has(section.id);
                    const shownItems = section.items.slice(0, 3);
                    return (
                      <div
                        key={section.id}
                        className="bg-card rounded-lg border border-border overflow-hidden"
                      >
                        {/* Section header toggle */}
                        <button
                          type="button"
                          onClick={() => toggleSection(section.id)}
                          className="w-full flex items-center gap-2 px-3 py-2.5 hover:bg-accent transition-colors duration-150"
                          data-ocid={`projects.section.${section.id}.toggle`}
                        >
                          <span className={section.accentClass}>
                            {section.icon}
                          </span>
                          {/* Section label: xs font-semibold uppercase tracking — consistent SectionHeader style */}
                          <span className="flex-1 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            {section.label}
                          </span>
                          <span className="text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded-full">
                            {section.items.length}
                          </span>
                          <span className="ml-1 text-muted-foreground">
                            {isCollapsed ? (
                              <ChevronRight size={13} />
                            ) : (
                              <ChevronDown size={13} />
                            )}
                          </span>
                        </button>

                        {/* Section content — CSS grid collapsible: zero layout shift.
                            grid-template-rows: 0fr → 1fr; no height: auto; no reflow.
                            Inner element needs min-h-0 to allow collapsing to zero. */}
                        <div
                          className={`collapsible-grid border-t border-border${!isCollapsed ? " is-open" : ""}`}
                        >
                          <div className="collapsible-inner">
                            <div
                              style={{
                                pointerEvents: isCollapsed ? "none" : "auto",
                              }}
                            >
                              {shownItems.length === 0 ? (
                                // Empty state component for each section
                                <EmptyState
                                  icon={
                                    <span className={section.accentClass}>
                                      {section.icon}
                                    </span>
                                  }
                                  heading={`No ${section.label.toLowerCase()} yet`}
                                  subtext={`Add ${section.label.toLowerCase()} to this project`}
                                  className="py-6"
                                  data-ocid={`projects.section.${section.id}.empty_state`}
                                />
                              ) : (
                                <>
                                  {shownItems.map((item, iIdx) => (
                                    <button
                                      key={item.id}
                                      type="button"
                                      onClick={() => {
                                        setActiveApp(section.id as AppId);
                                        if (selected)
                                          setActiveProjectId(selected.id);
                                      }}
                                      className={cn(
                                        // clear cursor-pointer, hover:bg-accent transition
                                        "w-full flex items-center gap-2 px-3 py-2 hover:bg-accent cursor-pointer transition-colors duration-150 text-sm",
                                        iIdx < shownItems.length - 1
                                          ? "border-b border-border"
                                          : "",
                                      )}
                                      data-ocid={`projects.section.${section.id}.item.${iIdx + 1}`}
                                    >
                                      <span className="flex-1 text-foreground text-sm truncate text-left">
                                        {item.title}
                                      </span>
                                      {item.priority ? (
                                        <BadgeChip
                                          variant={
                                            PRIORITY_BADGE_VARIANT[
                                              item.priority
                                            ]
                                          }
                                        >
                                          {item.priority}
                                        </BadgeChip>
                                      ) : (
                                        <span className="text-xs text-muted-foreground flex-shrink-0 truncate max-w-[80px]">
                                          {item.meta}
                                        </span>
                                      )}
                                    </button>
                                  ))}
                                  {section.items.length > 3 && (
                                    <div className="px-3 py-2 border-t border-border">
                                      <button
                                        type="button"
                                        className="text-xs font-medium text-primary hover:text-primary/80 transition-colors duration-150"
                                        onClick={() => {
                                          setActiveApp(section.id as AppId);
                                          if (selected)
                                            setActiveProjectId(selected.id);
                                        }}
                                      >
                                        +{section.items.length - 3} more
                                      </button>
                                    </div>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div
              className={cn(
                "flex-1 flex flex-col items-center justify-center",
                isMobile ? "hidden" : "",
              )}
              data-ocid="projects.detail.empty_state"
            >
              <EmptyState
                icon={<FolderOpen size={18} />}
                heading="Select a project"
                subtext="Choose a project from the list to view details."
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
