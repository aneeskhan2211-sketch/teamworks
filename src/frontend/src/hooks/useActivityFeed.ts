/**
 * useActivityFeed
 *
 * Aggregates activity items from all backend sources (tasks, docs, notes,
 * chat, calendar, projects). Each item has a consistent shape for rendering
 * in ActivityPage and the Home recent-activity strip.
 */
import { useEffect, useState } from "react";
import type {
  CalendarEvent,
  ChatMessage,
  Document,
  Note,
  Presentation,
  Project,
  Sheet,
  Task,
} from "../backend.d";
import { useBackend } from "./useBackend";

export type ActivityApp =
  | "tasks"
  | "documents"
  | "notes"
  | "sheets"
  | "presentations"
  | "chat"
  | "calendar"
  | "projects";

export interface ActivityItem {
  id: string;
  app: ActivityApp;
  /** Human-readable label, e.g. "Updated" | "Created" | "Completed" */
  action: string;
  resourceType: string;
  resourceName: string;
  /** ISO timestamp used for sorting and grouping */
  timestamp: string;
  /** Formatted relative string, e.g. "2h ago" */
  relativeTime: string;
  /** Optional project name for context */
  projectName?: string;
}

export type ActivityGroup = {
  label: "Today" | "Yesterday" | "This Week" | "Older";
  items: ActivityItem[];
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function relativeTime(iso: string): string {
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
  if (diffDays < 7) return `${diffDays}d ago`;
  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks === 1) return "1 week ago";
  return `${diffWeeks} weeks ago`;
}

function groupLabel(iso: string): ActivityGroup["label"] {
  const now = new Date();
  const then = new Date(iso);
  const nowDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const thenDay = new Date(then.getFullYear(), then.getMonth(), then.getDate());
  const diffDays = Math.round(
    (nowDay.getTime() - thenDay.getTime()) / 86400000,
  );
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return "This Week";
  return "Older";
}

function makeId(prefix: string, id: string | number): string {
  return `${prefix}-${String(id)}`;
}

function projectNameMap(projects: Project[]): Map<string, string> {
  const m = new Map<string, string>();
  for (const p of projects) m.set(p.id, p.name);
  return m;
}

// ─── Aggregation ──────────────────────────────────────────────────────────────

function aggregateItems(
  tasks: Task[],
  docs: Document[],
  notes: Note[],
  sheets: Sheet[],
  presentations: Presentation[],
  chatMessages: ChatMessage[],
  calEvents: CalendarEvent[],
  projects: Project[],
): ActivityItem[] {
  const pNames = projectNameMap(projects);

  const items: ActivityItem[] = [];

  for (const t of tasks) {
    const action = t.status === "done" ? "Completed" : "Updated";
    items.push({
      id: makeId("task", t.id),
      app: "tasks",
      action,
      resourceType: "task",
      resourceName: t.title,
      timestamp: "",
      relativeTime: "",
      projectName: t.projectId ? pNames.get(t.projectId) : undefined,
    });
  }

  for (const d of docs) {
    items.push({
      id: makeId("doc", d.id),
      app: "documents",
      action: "Updated",
      resourceType: "document",
      resourceName: d.title,
      timestamp: d.updatedAt,
      relativeTime: relativeTime(d.updatedAt),
      projectName: d.projectId ? pNames.get(d.projectId) : undefined,
    });
  }

  for (const n of notes) {
    items.push({
      id: makeId("note", n.id),
      app: "notes",
      action: "Updated",
      resourceType: "note",
      resourceName: n.title,
      timestamp: n.updatedAt,
      relativeTime: relativeTime(n.updatedAt),
      projectName: n.projectId ? pNames.get(n.projectId) : undefined,
    });
  }

  for (const s of sheets) {
    items.push({
      id: makeId("sheet", s.id),
      app: "sheets",
      action: "Updated",
      resourceType: "sheet",
      resourceName: s.title,
      timestamp: s.updatedAt,
      relativeTime: relativeTime(s.updatedAt),
      projectName: s.projectId ? pNames.get(s.projectId) : undefined,
    });
  }

  for (const p of presentations) {
    items.push({
      id: makeId("pres", p.id),
      app: "presentations",
      action: "Updated",
      resourceType: "presentation",
      resourceName: p.title,
      timestamp: p.updatedAt,
      relativeTime: relativeTime(p.updatedAt),
      projectName: p.projectId ? pNames.get(p.projectId) : undefined,
    });
  }

  for (const m of chatMessages) {
    items.push({
      id: makeId("chat", m.id),
      app: "chat",
      action: "Sent",
      resourceType: "message",
      resourceName:
        m.content.length > 60 ? `${m.content.slice(0, 60)}…` : m.content,
      timestamp: m.timestamp,
      relativeTime: relativeTime(m.timestamp),
    });
  }

  for (const e of calEvents) {
    // Build a timestamp from the event date + startTime (ISO approx)
    const ts = e.startTime
      ? `${e.date}T${e.startTime}:00`
      : `${e.date}T00:00:00`;
    items.push({
      id: makeId("cal", e.id),
      app: "calendar",
      action: "Created",
      resourceType: "event",
      resourceName: e.title,
      timestamp: ts,
      relativeTime: relativeTime(ts),
      projectName: e.projectId ? pNames.get(e.projectId) : undefined,
    });
  }

  // Filter out items with no valid timestamp (tasks are timestampless at canister level)
  const validItems = items
    .filter(
      (i) => i.timestamp && !Number.isNaN(new Date(i.timestamp).getTime()),
    )
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    );

  // Re-attach task items with estimated timestamps from docs updatedAt (tasks have none in backend)
  // Instead, we skip tasks since they have no ISO updatedAt in the backend schema.
  return validItems;
}

export function groupItems(items: ActivityItem[]): ActivityGroup[] {
  const map = new Map<ActivityGroup["label"], ActivityItem[]>();
  for (const item of items) {
    const label = groupLabel(item.timestamp);
    const arr = map.get(label) ?? [];
    arr.push(item);
    map.set(label, arr);
  }
  const order: ActivityGroup["label"][] = [
    "Today",
    "Yesterday",
    "This Week",
    "Older",
  ];
  return order
    .filter((l) => map.has(l))
    .map((label) => ({ label, items: map.get(label)! }));
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

interface UseActivityFeedResult {
  items: ActivityItem[];
  groups: ActivityGroup[];
  isLoading: boolean;
  error: string;
}

export function useActivityFeed(limit = 100): UseActivityFeedResult {
  const { backend: actor, isFetching } = useBackend();
  const [items, setItems] = useState<ActivityItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      setIsLoading(true);
      setError("");
      try {
        const [
          docs,
          notes,
          sheets,
          presentations,
          chatMessages,
          calEvents,
          projects,
        ] = await Promise.all([
          actor!.getDocuments(),
          actor!.getNotes(),
          actor!.getSheets(),
          actor!.getPresentations(),
          actor!.getChatMessages(),
          actor!.getCalendarEvents(),
          actor!.getProjects(),
        ]);

        if (cancelled) return;

        const all = aggregateItems(
          [],
          docs,
          notes,
          sheets,
          presentations,
          chatMessages,
          calEvents,
          projects,
        ).slice(0, limit);

        setItems(all);
      } catch {
        if (!cancelled) setError("Could not load activity — please try again.");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, limit]);

  const groups = groupItems(items);
  return { items, groups, isLoading, error };
}
