import { d as useWorkspace, j as jsxRuntimeExports, E as EmptyState, e as Activity, A as APP_COLORS, F as FileText, P as Presentation, C as Calendar, M as MessageSquare, f as StickyNote, T as Table2, g as SquareCheckBig } from "./index-DOQ1pHde.js";
import { u as useActivityFeed } from "./useActivityFeed-KaAskO9v.js";
const APP_ICONS = {
  documents: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 13 }),
  tasks: /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { size: 13 }),
  sheets: /* @__PURE__ */ jsxRuntimeExports.jsx(Table2, { size: 13 }),
  notes: /* @__PURE__ */ jsxRuntimeExports.jsx(StickyNote, { size: 13 }),
  chat: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 13 }),
  calendar: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 13 }),
  presentations: /* @__PURE__ */ jsxRuntimeExports.jsx(Presentation, { size: 13 }),
  projects: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 13 })
};
function getAppBg(app) {
  const base = APP_COLORS[app] ?? APP_COLORS.activity;
  return base.replace(/\)$/, " / 0.15)");
}
function ActivitySkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border px-4 py-3 flex items-center gap-3 animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-lg bg-muted flex-shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted rounded w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 bg-muted rounded w-1/3 opacity-60" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 w-14 bg-muted rounded opacity-50" })
  ] });
}
function ActivityRow({
  item,
  idx,
  onClick
}) {
  const appColor = APP_COLORS[item.app] ?? APP_COLORS.activity;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: "bg-card rounded-xl border border-border px-4 py-3 flex items-center gap-3 w-full text-left hover:bg-accent transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset",
      onClick: () => onClick(item),
      "data-ocid": `activity.item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0",
            style: {
              background: getAppBg(item.app),
              color: appColor
            },
            children: APP_ICONS[item.app]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground truncate", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
              item.action,
              " "
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: item.resourceName })
          ] }),
          item.projectName && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-primary mt-0.5 inline-block", children: item.projectName })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground flex-shrink-0", children: item.relativeTime })
      ]
    }
  );
}
function ActivityPage() {
  const { setActiveApp } = useWorkspace();
  const { groups, isLoading, error } = useActivityFeed(100);
  const handleItemClick = (item) => {
    setActiveApp(item.app);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col h-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-auto p-6", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "activity.skeleton", children: ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(ActivitySkeleton, {}, id)) }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12", "aria-live": "polite", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "rounded-xl border px-4 py-3 text-sm text-destructive",
      style: {
        background: "oklch(0.58 0.24 12 / 0.08)",
        borderColor: "oklch(0.58 0.24 12 / 0.25)"
      },
      "data-ocid": "activity.error_state",
      children: error
    }
  ) }) : groups.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    EmptyState,
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 18 }),
      heading: "No activity yet",
      subtext: "Actions across your workspace will appear here.",
      "data-ocid": "activity.empty_state"
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", "data-ocid": "activity.list", children: groups.map((group) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3", children: group.label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: group.items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      ActivityRow,
      {
        item,
        idx,
        onClick: handleItemClick
      },
      item.id
    )) })
  ] }, group.label)) }) }) });
}
export {
  ActivityPage as default
};
