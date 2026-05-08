/**
 * AuditLogTab — shared audit log view for UserSettings and PeoplePage.
 * Fetches getAuditLog(limit, offset) from the backend.
 * Only rendered when role rank >= 2 (admin/owner).
 */
import { Button } from "@/components/ui/button";
import { Activity, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useBackend } from "../hooks/useBackend";
import { toastMessage } from "../utils/errorHelpers";
import { EmptyState } from "./EmptyState";

// ---- Types ----------------------------------------------------------------

export interface AuditLog {
  id: string;
  timestamp: string; // ISO or millis string
  actorId: string;
  actorName: string;
  action: AuditAction;
  resourceType: string;
  resourceId: string;
  resourceTitle: string;
  details: string;
}

type AuditAction =
  | "created"
  | "updated"
  | "deleted"
  | "role_changed"
  | "invited"
  | "joined";

// ---- Helpers ---------------------------------------------------------------

const ACTION_STYLES: Record<
  AuditAction,
  { label: string; bg: string; color: string }
> = {
  created: {
    label: "Created",
    bg: "oklch(0.55 0.19 160 / 0.15)",
    color: "oklch(0.42 0.18 160)",
  },
  updated: {
    label: "Updated",
    bg: "oklch(0.52 0.18 250 / 0.15)",
    color: "oklch(0.42 0.18 250)",
  },
  deleted: {
    label: "Deleted",
    bg: "oklch(0.58 0.24 12 / 0.15)",
    color: "oklch(0.48 0.22 12)",
  },
  role_changed: {
    label: "Role",
    bg: "oklch(0.68 0.19 70 / 0.18)",
    color: "oklch(0.48 0.16 70)",
  },
  invited: {
    label: "Invited",
    bg: "oklch(0.54 0.22 290 / 0.15)",
    color: "oklch(0.44 0.20 290)",
  },
  joined: {
    label: "Joined",
    bg: "oklch(0.58 0.18 195 / 0.15)",
    color: "oklch(0.44 0.16 195)",
  },
};

function getActionStyle(action: string): {
  label: string;
  bg: string;
  color: string;
} {
  return (
    ACTION_STYLES[action as AuditAction] ?? {
      label: action,
      bg: "oklch(0.89 0.008 247)",
      color: "oklch(0.55 0.04 264)",
    }
  );
}

function relativeTime(ts: string): string {
  const date =
    ts.length <= 16 && /^\d+$/.test(ts)
      ? new Date(Number(ts) / 1_000_000) // nanoseconds
      : new Date(ts);
  const now = Date.now();
  const diff = now - date.getTime();
  const secs = Math.floor(diff / 1000);
  if (secs < 60) return "Just now";
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

// ---- Skeleton ---------------------------------------------------------------

function AuditSkeleton() {
  return (
    <div
      className="flex items-start gap-3 px-4 animate-pulse"
      style={{ height: "64px" }}
      aria-hidden="true"
    >
      <div className="mt-1 w-14 h-5 rounded-full bg-muted flex-shrink-0" />
      <div className="flex-1 min-w-0 space-y-1.5 pt-0.5">
        <div className="h-3 bg-muted rounded w-3/4" />
        <div className="h-2.5 bg-muted rounded w-1/2 opacity-60" />
      </div>
      <div className="w-10 h-2.5 bg-muted rounded mt-1.5 flex-shrink-0" />
    </div>
  );
}

// ---- Row ---------------------------------------------------------------

function AuditRow({ entry }: { entry: AuditLog }) {
  const style = getActionStyle(entry.action);
  const summary = `${entry.resourceType}${entry.resourceTitle ? `: ${entry.resourceTitle}` : ""}`;

  return (
    <div
      className="flex items-start gap-3 px-4 py-2 hover:bg-accent transition-colors duration-150"
      style={{ minHeight: "64px" }}
      data-ocid={`audit.row.${entry.id}`}
    >
      {/* Action badge */}
      <div className="flex-shrink-0 mt-0.5" style={{ width: "56px" }}>
        <span
          className="inline-flex items-center h-5 px-2 rounded-full text-[10px] font-semibold leading-none whitespace-nowrap"
          style={{ background: style.bg, color: style.color }}
        >
          {style.label}
        </span>
      </div>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        <p className="text-[13px] leading-snug text-foreground truncate">
          <span className="font-semibold">{entry.actorName}</span>{" "}
          <span className="text-muted-foreground">{summary}</span>
        </p>
        {entry.details ? (
          <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
            {entry.details}
          </p>
        ) : (
          /* Reserve height so all rows are the same visual weight */
          <p
            className="text-[11px] text-transparent mt-0.5 select-none"
            aria-hidden
          >
            &nbsp;
          </p>
        )}
      </div>

      {/* Timestamp */}
      <span className="flex-shrink-0 text-[11px] text-muted-foreground mt-0.5 whitespace-nowrap">
        {relativeTime(entry.timestamp)}
      </span>
    </div>
  );
}

// ---- Main component -------------------------------------------------------

interface AuditLogTabProps {
  /** compact = used inside UserSettings (narrow panel); default = full page */
  compact?: boolean;
}

export function AuditLogTab({ compact = false }: AuditLogTabProps) {
  const { backend: actor } = useBackend();
  const [entries, setEntries] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [offset, setOffset] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const LIMIT = 50;

  const fetchLogs = useCallback(
    async (nextOffset: number, append: boolean) => {
      if (!actor) return;
      if (nextOffset === 0) setLoading(true);
      else setLoadingMore(true);
      setError("");
      try {
        // Cast: getAuditLog is defined in backend but not yet in backend.d.ts
        const raw = await (
          actor as unknown as {
            getAuditLog(limit: bigint, offset: bigint): Promise<AuditLog[]>;
          }
        ).getAuditLog(BigInt(LIMIT), BigInt(nextOffset));
        setEntries((prev) => (append ? [...prev, ...raw] : raw));
        setOffset(nextOffset + raw.length);
        // hasMore is true only when the backend returned a full page
        setHasMore(raw.length >= LIMIT);
      } catch (err) {
        setError(toastMessage(err, "load audit log"));
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [actor],
  );

  useEffect(() => {
    void fetchLogs(0, false);
  }, [fetchLogs]);

  // ---- Loading state (5 skeleton rows, fixed layout) ----
  if (loading) {
    return (
      <div
        className={compact ? "" : "py-2"}
        aria-live="polite"
        aria-label="Loading audit log"
      >
        {["s1", "s2", "s3", "s4", "s5"].map((k) => (
          <AuditSkeleton key={k} />
        ))}
      </div>
    );
  }

  // ---- Error state ----
  if (error) {
    return (
      <div
        className="flex flex-col items-center gap-3 py-10 px-4 text-center"
        data-ocid="audit.error_state"
        aria-live="polite"
      >
        <p className="text-[13px] text-destructive font-medium">
          Could not load audit log
        </p>
        <p className="text-[12px] text-muted-foreground">{error}</p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => void fetchLogs(0, false)}
          className="h-7 text-[12px] gap-1.5"
          data-ocid="audit.retry_button"
        >
          <RefreshCw size={12} />
          Retry
        </Button>
      </div>
    );
  }

  // ---- Empty state ----
  if (entries.length === 0) {
    return (
      <EmptyState
        icon={<Activity size={18} />}
        heading="No activity logged yet"
        subtext="Actions taken by team members will appear here."
        className={compact ? "py-12" : "py-16"}
      />
    );
  }

  // ---- Entries ----
  return (
    <div data-ocid="audit.list">
      <div className={compact ? "" : "divide-y divide-border"}>
        {entries.map((entry) => (
          <AuditRow key={entry.id} entry={entry} />
        ))}
      </div>

      {hasMore && (
        <div className="px-4 py-3 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            onClick={() => void fetchLogs(offset, true)}
            disabled={loadingMore}
            className="w-full h-8 text-[12px] gap-1.5 disabled:opacity-50"
            data-ocid="audit.load_more_button"
          >
            {loadingMore ? (
              <span className="w-3 h-3 border-2 border-muted-foreground/30 border-t-muted-foreground rounded-full animate-spin" />
            ) : null}
            Load 50 more
          </Button>
        </div>
      )}
    </div>
  );
}
