import { u as useBackend, r as reactExports } from "./index-DOQ1pHde.js";
function relativeTime(iso) {
  const now = Date.now();
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const diffMs = now - then;
  const diffMins = Math.floor(diffMs / 6e4);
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
function groupLabel(iso) {
  const now = /* @__PURE__ */ new Date();
  const then = new Date(iso);
  const nowDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const thenDay = new Date(then.getFullYear(), then.getMonth(), then.getDate());
  const diffDays = Math.round(
    (nowDay.getTime() - thenDay.getTime()) / 864e5
  );
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return "This Week";
  return "Older";
}
function makeId(prefix, id) {
  return `${prefix}-${String(id)}`;
}
function projectNameMap(projects) {
  const m = /* @__PURE__ */ new Map();
  for (const p of projects) m.set(p.id, p.name);
  return m;
}
function aggregateItems(tasks, docs, notes, sheets, presentations, chatMessages, calEvents, projects) {
  const pNames = projectNameMap(projects);
  const items = [];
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
      projectName: t.projectId ? pNames.get(t.projectId) : void 0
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
      projectName: d.projectId ? pNames.get(d.projectId) : void 0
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
      projectName: n.projectId ? pNames.get(n.projectId) : void 0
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
      projectName: s.projectId ? pNames.get(s.projectId) : void 0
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
      projectName: p.projectId ? pNames.get(p.projectId) : void 0
    });
  }
  for (const m of chatMessages) {
    items.push({
      id: makeId("chat", m.id),
      app: "chat",
      action: "Sent",
      resourceType: "message",
      resourceName: m.content.length > 60 ? `${m.content.slice(0, 60)}…` : m.content,
      timestamp: m.timestamp,
      relativeTime: relativeTime(m.timestamp)
    });
  }
  for (const e of calEvents) {
    const ts = e.startTime ? `${e.date}T${e.startTime}:00` : `${e.date}T00:00:00`;
    items.push({
      id: makeId("cal", e.id),
      app: "calendar",
      action: "Created",
      resourceType: "event",
      resourceName: e.title,
      timestamp: ts,
      relativeTime: relativeTime(ts),
      projectName: e.projectId ? pNames.get(e.projectId) : void 0
    });
  }
  const validItems = items.filter(
    (i) => i.timestamp && !Number.isNaN(new Date(i.timestamp).getTime())
  ).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
  return validItems;
}
function groupItems(items) {
  const map = /* @__PURE__ */ new Map();
  for (const item of items) {
    const label = groupLabel(item.timestamp);
    const arr = map.get(label) ?? [];
    arr.push(item);
    map.set(label, arr);
  }
  const order = [
    "Today",
    "Yesterday",
    "This Week",
    "Older"
  ];
  return order.filter((l) => map.has(l)).map((label) => ({ label, items: map.get(label) }));
}
function useActivityFeed(limit = 100) {
  const { backend: actor, isFetching } = useBackend();
  const [items, setItems] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [error, setError] = reactExports.useState("");
  reactExports.useEffect(() => {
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
          projects
        ] = await Promise.all([
          actor.getDocuments(),
          actor.getNotes(),
          actor.getSheets(),
          actor.getPresentations(),
          actor.getChatMessages(),
          actor.getCalendarEvents(),
          actor.getProjects()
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
          projects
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
export {
  useActivityFeed as u
};
