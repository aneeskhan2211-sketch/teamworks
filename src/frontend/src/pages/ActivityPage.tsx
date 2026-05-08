import {
  Activity,
  Calendar,
  CheckSquare,
  FileText,
  MessageSquare,
  Presentation,
  StickyNote,
  Table2,
} from "lucide-react";
import { EmptyState } from "../components/EmptyState";
import { useWorkspace } from "../context/WorkspaceContext";
import type { ActivityApp, ActivityItem } from "../hooks/useActivityFeed";
import { useActivityFeed } from "../hooks/useActivityFeed";
import { APP_COLORS } from "../utils/appColors";

// ─── Icon map ─────────────────────────────────────────────────────────────────

const APP_ICONS: Record<ActivityApp, React.ReactNode> = {
  documents: <FileText size={13} />,
  tasks: <CheckSquare size={13} />,
  sheets: <Table2 size={13} />,
  notes: <StickyNote size={13} />,
  chat: <MessageSquare size={13} />,
  calendar: <Calendar size={13} />,
  presentations: <Presentation size={13} />,
  projects: <FileText size={13} />,
};

function getAppBg(app: ActivityApp): string {
  const base = APP_COLORS[app] ?? APP_COLORS.activity;
  return base.replace(/\)$/, " / 0.15)");
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function ActivitySkeleton() {
  return (
    <div className="bg-card rounded-xl border border-border px-4 py-3 flex items-center gap-3 animate-pulse">
      <div className="w-7 h-7 rounded-lg bg-muted flex-shrink-0" />
      <div className="flex-1 min-w-0 space-y-2">
        <div className="h-3 bg-muted rounded w-3/4" />
        <div className="h-2.5 bg-muted rounded w-1/3 opacity-60" />
      </div>
      <div className="h-2.5 w-14 bg-muted rounded opacity-50" />
    </div>
  );
}

// ─── Activity item row ────────────────────────────────────────────────────────

function ActivityRow({
  item,
  idx,
  onClick,
}: {
  item: ActivityItem;
  idx: number;
  onClick: (item: ActivityItem) => void;
}) {
  const appColor = APP_COLORS[item.app] ?? APP_COLORS.activity;
  return (
    <button
      type="button"
      className="bg-card rounded-xl border border-border px-4 py-3 flex items-center gap-3 w-full text-left hover:bg-accent transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
      onClick={() => onClick(item)}
      data-ocid={`activity.item.${idx + 1}`}
    >
      {/* App icon with token-derived background */}
      <div
        className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{
          background: getAppBg(item.app),
          color: appColor,
        }}
      >
        {APP_ICONS[item.app]}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm text-foreground truncate">
          <span className="text-muted-foreground">{item.action} </span>
          <span className="font-medium">{item.resourceName}</span>
        </p>
        {item.projectName && (
          <span className="text-xs font-medium text-primary mt-0.5 inline-block">
            {item.projectName}
          </span>
        )}
      </div>

      <span className="text-xs text-muted-foreground flex-shrink-0">
        {item.relativeTime}
      </span>
    </button>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ActivityPage() {
  const { setActiveApp } = useWorkspace();
  const { groups, isLoading, error } = useActivityFeed(100);

  const handleItemClick = (item: ActivityItem) => {
    setActiveApp(item.app);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Scrollable content */}
      <div className="flex-1 overflow-auto p-6">
        {isLoading ? (
          <div className="space-y-2" data-ocid="activity.skeleton">
            {(["sk-1", "sk-2", "sk-3", "sk-4", "sk-5"] as const).map((id) => (
              <ActivitySkeleton key={id} />
            ))}
          </div>
        ) : error ? (
          <div className="h-12" aria-live="polite">
            <div
              className="rounded-xl border px-4 py-3 text-sm text-destructive"
              style={{
                background: "oklch(0.58 0.24 12 / 0.08)",
                borderColor: "oklch(0.58 0.24 12 / 0.25)",
              }}
              data-ocid="activity.error_state"
            >
              {error}
            </div>
          </div>
        ) : groups.length === 0 ? (
          <EmptyState
            icon={<Activity size={18} />}
            heading="No activity yet"
            subtext="Actions across your workspace will appear here."
            data-ocid="activity.empty_state"
          />
        ) : (
          <div className="space-y-6" data-ocid="activity.list">
            {groups.map((group) => (
              <div key={group.label}>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
                  {group.label}
                </div>
                <div className="space-y-2">
                  {group.items.map((item, idx) => (
                    <ActivityRow
                      key={item.id}
                      item={item}
                      idx={idx}
                      onClick={handleItemClick}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
