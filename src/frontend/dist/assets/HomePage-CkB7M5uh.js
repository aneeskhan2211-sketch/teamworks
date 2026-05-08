import { d as useWorkspace, u as useBackend, i as useRole, l as useToast, z as getStoredProfile, r as reactExports, A as APP_COLORS, t as toastMessage, j as jsxRuntimeExports, U as Users, g as SquareCheckBig, F as FileText, C as Calendar, o as Plus, E as EmptyState, G as FolderOpen, b as cn, e as Activity, J as TriangleAlert, K as RefreshCw, P as Presentation, f as StickyNote, T as Table2, M as MessageSquare } from "./index-DOQ1pHde.js";
import { B as Badge } from "./badge-mX51qVH5.js";
import { u as useActivityFeed } from "./useActivityFeed-KaAskO9v.js";
import { todayIso, formatTime12 } from "./CalendarPage-zsJMzlnO.js";
import { C as Copy } from "./copy-1RzqUJa2.js";
const FILE_ICONS = {
  document: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 14, style: { color: APP_COLORS.documents } }),
  sheet: /* @__PURE__ */ jsxRuntimeExports.jsx(Table2, { size: 14, style: { color: APP_COLORS.sheets } }),
  note: /* @__PURE__ */ jsxRuntimeExports.jsx(StickyNote, { size: 14, style: { color: APP_COLORS.notes } }),
  presentation: /* @__PURE__ */ jsxRuntimeExports.jsx(Presentation, { size: 14, style: { color: APP_COLORS.presentations } })
};
const APP_TILES = [
  {
    id: "documents",
    label: "Documents",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 18, style: { color: APP_COLORS.documents } })
  },
  {
    id: "sheets",
    label: "Sheets",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Table2, { size: 18, style: { color: APP_COLORS.sheets } })
  },
  {
    id: "presentations",
    label: "Presentations",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Presentation, { size: 18, style: { color: APP_COLORS.presentations } })
  },
  {
    id: "tasks",
    label: "Tasks",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { size: 18, style: { color: APP_COLORS.tasks } })
  },
  {
    id: "calendar",
    label: "Calendar",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 18, style: { color: APP_COLORS.calendar } })
  },
  {
    id: "chat",
    label: "Chat",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 18, style: { color: APP_COLORS.chat } })
  },
  {
    id: "notes",
    label: "Notes",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(StickyNote, { size: 18, style: { color: APP_COLORS.notes } })
  }
];
const ACTIVITY_APP_ICONS = {
  documents: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 12 }),
  tasks: /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { size: 12 }),
  sheets: /* @__PURE__ */ jsxRuntimeExports.jsx(Table2, { size: 12 }),
  notes: /* @__PURE__ */ jsxRuntimeExports.jsx(StickyNote, { size: 12 }),
  chat: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 12 }),
  calendar: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 12 }),
  presentations: /* @__PURE__ */ jsxRuntimeExports.jsx(Presentation, { size: 12 }),
  projects: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 12 })
};
function formatRelative(iso) {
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
  if (diffDays < 7) return `${diffDays} days ago`;
  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks === 1) return "1 week ago";
  return `${diffWeeks} weeks ago`;
}
function HomeSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-auto px-6 py-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: "44px" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-56 rounded bg-muted animate-pulse mb-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-72 rounded bg-muted animate-pulse opacity-60" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: ["tasks", "files", "events"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-20 rounded bg-muted animate-pulse mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-10 rounded bg-muted animate-pulse" })
    ] }, k)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-24 rounded bg-muted animate-pulse mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border overflow-hidden", children: ["f1", "f2", "f3", "f4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 px-4 py-3 border-b border-border last:border-0",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded bg-muted animate-pulse flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-3 rounded bg-muted animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-16 rounded bg-muted animate-pulse" })
          ]
        },
        k
      )) })
    ] })
  ] });
}
const SEED_PROJECTS = [
  {
    id: "proj-1",
    name: "Product Launch",
    description: "Q2 product launch for the core platform",
    color: APP_COLORS.documents,
    progress: 65,
    dueDate: "Apr 30, 2026"
  },
  {
    id: "proj-2",
    name: "Design System",
    description: "Unified component library and brand guidelines",
    color: APP_COLORS.sheets,
    progress: 40,
    dueDate: "May 15, 2026"
  },
  {
    id: "proj-3",
    name: "Q2 Planning",
    description: "Strategic objectives and quarterly roadmap",
    color: APP_COLORS.tasks,
    progress: 20,
    dueDate: "Apr 10, 2026"
  }
];
function getGreeting() {
  const hour = (/* @__PURE__ */ new Date()).getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
function ActivityStrip({
  onViewAll,
  onItemClick
}) {
  const { items, isLoading } = useActivityFeed(5);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl px-3 py-2.5 flex items-center gap-3 animate-pulse",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-lg bg-muted flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-3 bg-muted rounded" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-2.5 bg-muted rounded opacity-60" })
        ]
      },
      i
    )) });
  }
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic px-1", children: "No activity yet — start creating content across your workspace." });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
    items.map((item, idx) => {
      const appColor = APP_COLORS[item.app] ?? APP_COLORS.activity;
      const appBg = appColor.replace(/\)$/, " / 0.15)");
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "flex items-center gap-3 px-3 py-2.5 rounded-xl border border-border bg-card w-full text-left hover:bg-accent transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
          onClick: () => onItemClick(item),
          "data-ocid": `home.activity.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0",
                style: { background: appBg, color: appColor },
                children: ACTIVITY_APP_ICONS[item.app]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex-1 text-[12px] text-foreground truncate min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                item.action,
                " "
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: item.resourceName })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground flex-shrink-0", children: item.relativeTime })
          ]
        },
        item.id
      );
    }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: onViewAll,
        className: "w-full text-center text-xs font-medium text-primary hover:text-primary/80 transition-colors duration-150 pt-1 focus-visible:ring-2 focus-visible:ring-primary rounded",
        "data-ocid": "home.activity.view_all.button",
        children: "View all activity"
      }
    )
  ] });
}
function BackendErrorBanner({
  visible,
  onRetry
}) {
  return (
    // Reserve fixed height at all times — opacity fade on outer wrapper, no layout shift
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        style: {
          height: "44px",
          opacity: visible ? 1 : 0,
          pointerEvents: visible ? "auto" : "none",
          transition: "opacity 200ms ease"
        },
        "aria-live": "polite",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2.5 px-4 py-2.5 rounded-xl border",
            style: {
              background: "oklch(0.97 0.03 85 / 0.6)",
              borderColor: "oklch(0.80 0.10 85)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                TriangleAlert,
                {
                  size: 13,
                  style: { color: "oklch(0.60 0.14 75)", flexShrink: 0 }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-[12px] font-medium flex-1",
                  style: { color: "oklch(0.40 0.10 75)" },
                  children: "Workspace data is unavailable"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: onRetry,
                  className: "flex items-center gap-1 text-[12px] font-semibold transition-opacity duration-150 hover:opacity-70 focus-visible:ring-2 focus-visible:ring-primary rounded",
                  style: { color: "oklch(0.50 0.14 75)" },
                  "data-ocid": "home.error_banner.retry_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 11 }),
                    "Try again"
                  ]
                }
              )
            ]
          }
        )
      }
    )
  );
}
function HomePage() {
  const { setActiveApp } = useWorkspace();
  const { backend: actor, isFetching } = useBackend();
  const { isAdmin } = useRole();
  const toast = useToast();
  const profile = getStoredProfile();
  const workspaceName = (profile == null ? void 0 : profile.workspaceName) ?? "Your Workspace";
  const displayName = (profile == null ? void 0 : profile.displayName) ?? "there";
  const today = todayIso();
  const [recentFiles, setRecentFiles] = reactExports.useState([]);
  const [todayEvents, setTodayEvents] = reactExports.useState([]);
  const [projects, setProjects] = reactExports.useState(SEED_PROJECTS);
  const [openTaskCount, setOpenTaskCount] = reactExports.useState(null);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [hasError, setHasError] = reactExports.useState(false);
  const retryCountRef = reactExports.useRef(0);
  const load = reactExports.useCallback(async () => {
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
        tasks
      ] = await Promise.all([
        actor.getDocuments(),
        actor.getNotes(),
        actor.getCalendarEvents(),
        actor.getProjects(),
        actor.getSheets(),
        actor.getPresentations(),
        actor.getTasks()
      ]);
      const files = [
        ...docs.map((d) => ({
          id: String(d.id),
          type: "document",
          title: d.title,
          updatedAtISO: d.updatedAt,
          appId: "documents"
        })),
        ...notes.map((n) => ({
          id: String(n.id),
          type: "note",
          title: n.title,
          updatedAtISO: n.updatedAt,
          appId: "notes"
        })),
        ...sheets.map((s) => ({
          id: String(s.id),
          type: "sheet",
          title: s.title,
          updatedAtISO: s.updatedAt,
          appId: "sheets"
        })),
        ...presentations.map((p) => ({
          id: String(p.id),
          type: "presentation",
          title: p.title,
          updatedAtISO: p.updatedAt,
          appId: "presentations"
        }))
      ].sort(
        (a, b) => new Date(b.updatedAtISO).getTime() - new Date(a.updatedAtISO).getTime()
      ).slice(0, 8);
      setRecentFiles(files);
      setTodayEvents(calEvents.filter((e) => e.date === today));
      setOpenTaskCount(
        tasks.filter(
          (t) => t.status === "todo" || t.status === "inProgress"
        ).length
      );
      if (backendProjects.length > 0) {
        setProjects(
          backendProjects.slice(0, 3).map((p) => ({
            ...p,
            progress: Number(p.progress)
          }))
        );
      }
      setHasError(false);
      setIsLoading(false);
    } catch (err) {
      setHasError(true);
      setIsLoading(false);
      toast.error(toastMessage(err, "load workspace data"), {
        category: "polling-home"
      });
    }
  }, [actor, isFetching, today, toast]);
  reactExports.useEffect(() => {
    load();
  }, [load]);
  const handleRetry = reactExports.useCallback(() => {
    retryCountRef.current += 1;
    load();
  }, [load]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col h-full overflow-y-auto", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(HomeSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 w-full px-4 md:px-6 py-6 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(BackendErrorBanner, { visible: hasError, onRetry: handleRetry }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-[20px] font-bold text-foreground", children: [
        getGreeting(),
        ",",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: displayName.split(" ")[0] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[13px] text-muted-foreground mt-0.5", children: [
        (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric"
        }),
        " ",
        "— ",
        "Here’s what’s happening in",
        " ",
        workspaceName,
        "."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-lg border border-border p-4 flex items-center justify-between",
        "data-ocid": "home.workspace_banner.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-[14px] text-foreground", children: workspaceName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: "Workspace" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted hover:bg-muted/80 transition-colors duration-150 text-muted-foreground text-xs font-medium focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 border border-border",
                  onClick: () => {
                    var _a;
                    return (_a = navigator.clipboard) == null ? void 0 : _a.writeText(window.location.href);
                  },
                  "data-ocid": "home.copy_invite.button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 11 }),
                    "Copy invite"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveApp("people"),
                  className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted hover:bg-muted/80 transition-colors duration-150 text-muted-foreground text-xs font-medium focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 border border-border",
                  "data-ocid": "home.manage_team.button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 11 }),
                    "Manage team"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs font-medium", children: isAdmin ? "Admin" : "Member" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border p-4",
          "data-ocid": "home.stats.open_tasks.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { size: 14, style: { color: APP_COLORS.tasks } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Open tasks" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-2xl font-bold",
                style: { color: APP_COLORS.tasks },
                children: hasError ? "—" : openTaskCount ?? 0
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border p-4",
          "data-ocid": "home.stats.recent_docs.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 14, style: { color: APP_COLORS.documents } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Recent files" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-2xl font-bold",
                style: { color: APP_COLORS.documents },
                children: hasError ? "—" : recentFiles.length
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card rounded-xl border border-border p-4",
          "data-ocid": "home.stats.today_events.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 14, style: { color: APP_COLORS.calendar } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Today's events" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-2xl font-bold",
                style: { color: APP_COLORS.calendar },
                children: hasError ? "—" : todayEvents.length
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-[15px] text-foreground", children: "Recent files" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveApp("documents"),
            className: "flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 rounded",
            "data-ocid": "home.new_document.header_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 }),
              "New"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-xl border border-border overflow-hidden min-h-[120px]", children: recentFiles.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { size: 18 }),
          heading: "No recent files",
          subtext: "Create a document, note, or sheet to get started.",
          action: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setActiveApp("documents"),
              className: "text-[12px] font-medium px-3 py-1.5 rounded-lg bg-primary text-primary-foreground transition-colors duration-150 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              "data-ocid": "home.create_document.button",
              children: "New Document"
            }
          ),
          "data-ocid": "home.files.empty_state"
        }
      ) : recentFiles.map((file, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: cn(
            "flex items-center gap-3 px-4 py-3 transition-colors duration-150 cursor-pointer w-full text-left hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
            idx < recentFiles.length - 1 ? "border-b border-border" : ""
          ),
          onClick: () => setActiveApp(file.appId),
          "data-ocid": `home.file.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-shrink-0", children: FILE_ICONS[file.type] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-[13px] text-foreground font-medium truncate min-w-0", children: file.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "text-[10px] px-1.5 py-0.5 font-medium flex-shrink-0 capitalize",
                children: file.type
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground flex-shrink-0", children: formatRelative(file.updatedAtISO) })
          ]
        },
        file.id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-[15px] text-foreground", children: "My projects" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setActiveApp("projects"),
              className: "text-xs font-medium text-primary hover:text-primary/80 transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 rounded",
              "data-ocid": "home.projects.link",
              children: "View all"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          projects.map((project, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card rounded-xl border border-border p-4 hover:shadow-sm transition-shadow duration-150 cursor-pointer",
              style: {
                borderLeft: `4px solid ${project.color}`
              },
              "data-ocid": `home.project.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-[13px] text-foreground mb-1", children: project.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mb-3 line-clamp-1", children: project.description }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[10px] text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Progress" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      project.progress,
                      "%"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "h-full rounded-full",
                      style: {
                        width: `${project.progress}%`,
                        background: project.color,
                        transition: "width 200ms ease"
                      }
                    }
                  ) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] text-muted-foreground mt-2", children: [
                  "Due ",
                  project.dueDate
                ] })
              ]
            },
            project.id
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setActiveApp("projects"),
              className: "flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border p-4 transition-colors duration-150 hover:border-primary/40 hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
              "data-ocid": "home.new_project.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16, className: "text-muted-foreground mb-1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] text-muted-foreground", children: "New project" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-[15px] text-foreground mb-3", children: "Apps" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: APP_TILES.map((app) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveApp(app.id),
            className: "flex flex-col items-center gap-2 p-3 rounded-xl border border-border hover:bg-accent transition-colors duration-150 text-center focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
            "data-ocid": `home.app_tile.${app.id}.button`,
            children: [
              app.icon,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold text-foreground", children: app.label })
            ]
          },
          app.id
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 14, style: { color: APP_COLORS.calendar } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-[15px] text-foreground", children: "Today" })
      ] }),
      todayEvents.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card",
          "data-ocid": "home.today_events.empty_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground italic", children: "No events today — a clear day ahead." })
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: todayEvents.map((ev) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setActiveApp("calendar"),
          className: "flex items-center gap-2 px-3 py-2 rounded-xl border border-border hover:shadow-sm transition-shadow duration-150 bg-card text-left focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
          "data-ocid": "home.today_event.button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-2 h-2 rounded-full flex-shrink-0",
                style: { background: ev.color }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[13px] font-medium text-foreground", children: ev.title }),
            ev.startTime && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatTime12(ev.startTime) })
          ]
        },
        ev.id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "home.activity.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 14, className: "text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-[15px] text-foreground", children: "Recent activity" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ActivityStrip,
        {
          onViewAll: () => setActiveApp("activity"),
          onItemClick: (item) => setActiveApp(item.app)
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "pt-4 pb-2 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " TeamWorks. Built with love using",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "hover:text-foreground transition-colors duration-150",
          children: "caffeine.ai"
        }
      )
    ] }) })
  ] }) });
}
export {
  HomePage as default
};
