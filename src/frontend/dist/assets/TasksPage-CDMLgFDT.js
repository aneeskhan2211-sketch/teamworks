import { c as createLucideIcon, r as reactExports, h as useEffectiveRole, u as useBackend, d as useWorkspace, l as useToast, k as useIsMobile, aa as TASK_STATUS_COLORS, t as toastMessage, j as jsxRuntimeExports, O as ChevronLeft, R as ReadOnlyBanner, b as cn, q as MUTED_COLOR, ab as MUTED_TEXT_COLOR, Q as ChevronRight, a9 as PRIORITY_COLORS, ac as SELECTION_BORDER_COLOR, ad as OVERDUE_BORDER_COLOR, ae as SELECTION_FILL_COLOR, af as SUBTASK_DONE_COLOR, ag as SUBTASK_IN_PROGRESS_COLOR, o as Plus, X, ah as CircleCheckBig, ai as SUBTASK_COUNTER_COLOR, aj as SUBTASK_DONE_COLOR_FAINT, ak as SUBTASK_COUNTER_BG } from "./index-DOQ1pHde.js";
import { T as Trash2 } from "./trash-2-db0hXM_t.js";
import { C as CircleAlert } from "./circle-alert-aPyq9Ub7.js";
import { C as ChevronDown } from "./chevron-down-FZocYHye.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode);
const COLUMNS = [
  {
    id: "todo",
    label: "To Do",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { size: 13 }),
    color: TASK_STATUS_COLORS.todo
  },
  {
    id: "inProgress",
    label: "In Progress",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 13 }),
    color: TASK_STATUS_COLORS.inProgress
  },
  {
    id: "done",
    label: "Done",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 13 }),
    color: TASK_STATUS_COLORS.done
  }
];
const PRIORITY_META = PRIORITY_COLORS;
const SORT_OPTIONS = [
  { value: "created", label: "Created" },
  { value: "dueDate", label: "Due Date" },
  { value: "priority", label: "Priority" },
  { value: "assignee", label: "Assignee" }
];
const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 };
const FILTERS_LS_KEY = "tw_tasks_filters";
function formatDateValue(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().split("T")[0];
}
function formatDateLabel(isoDate) {
  const d = /* @__PURE__ */ new Date(`${isoDate}T00:00:00`);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function isOverdue(task) {
  if (!task.dueDate || task.status === "done") return false;
  const d = new Date(task.dueDate);
  if (Number.isNaN(d.getTime())) return false;
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  return d < today;
}
function isInputFocused() {
  const el = document.activeElement;
  if (!el) return false;
  const tag = el.tagName.toLowerCase();
  return tag === "input" || tag === "textarea" || tag === "select" || el.isContentEditable;
}
function sortTasks(tasks, sortBy) {
  return [...tasks].sort((a, b) => {
    switch (sortBy) {
      case "dueDate": {
        const aDate = a.dueDate ? new Date(a.dueDate).getTime() : Number.POSITIVE_INFINITY;
        const bDate = b.dueDate ? new Date(b.dueDate).getTime() : Number.POSITIVE_INFINITY;
        return aDate - bDate;
      }
      case "priority": {
        const ap = PRIORITY_ORDER[a.priority] ?? 1;
        const bp = PRIORITY_ORDER[b.priority] ?? 1;
        return ap - bp;
      }
      case "assignee":
        return (a.assignee ?? "").localeCompare(b.assignee ?? "");
      default:
        return 0;
    }
  });
}
const EMPTY_FILTER = { assignee: "", priority: "", labels: [] };
function isFilterActive(f) {
  return f.assignee !== "" || f.priority !== "" || f.labels.length > 0;
}
function applyFilters(tasks, f) {
  return tasks.filter((t) => {
    if (f.assignee) {
      if (f.assignee === "__unassigned__") {
        if (t.assignee) return false;
      } else {
        if (t.assignee !== f.assignee) return false;
      }
    }
    if (f.priority && t.priority !== f.priority) return false;
    if (f.labels.length > 0) {
      const tl = t.labels ?? [];
      if (!f.labels.every((l) => tl.includes(l))) return false;
    }
    return true;
  });
}
function loadFiltersFromStorage() {
  try {
    const raw = localStorage.getItem(FILTERS_LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
  }
  return EMPTY_FILTER;
}
function saveFiltersToStorage(f) {
  try {
    localStorage.setItem(FILTERS_LS_KEY, JSON.stringify(f));
  } catch {
  }
}
function KanbanSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [0, 1, 2].map((colIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col rounded-xl border border-border bg-muted/20",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-2.5 border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-16 rounded bg-muted animate-pulse" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto h-4 w-5 rounded-full bg-muted animate-pulse" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 p-2 space-y-2 min-h-[80px]", children: ["card-0", "card-1", ...colIdx === 0 ? ["card-2"] : []].map(
          (k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "px-3 py-2.5 bg-card rounded-lg border border-border",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-4/5 rounded bg-muted animate-pulse mb-2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-10 rounded bg-muted animate-pulse" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-16 rounded bg-muted animate-pulse" })
                ] })
              ]
            },
            k
          )
        ) })
      ]
    },
    colIdx
  )) });
}
function LabelsSection({
  task,
  canEdit,
  onUpdate,
  onLabelsChanged
}) {
  const [newLabel, setNewLabel] = reactExports.useState("");
  const labels = task.labels ?? [];
  const addLabel = () => {
    const label = newLabel.trim();
    if (!label || labels.includes(label)) {
      setNewLabel("");
      return;
    }
    onUpdate({ ...task, labels: [...labels, label] });
    onLabelsChanged();
    setNewLabel("");
  };
  const removeLabel = (label) => {
    onUpdate({ ...task, labels: labels.filter((l) => l !== label) });
    onLabelsChanged();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground uppercase tracking-wide font-medium mb-1.5 block", children: "Labels" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 mb-2", children: [
      labels.map((label) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: "inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-medium",
          children: [
            label,
            canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removeLabel(label),
                className: "w-3 h-3 flex items-center justify-center text-muted-foreground hover:text-destructive transition-opacity duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                "aria-label": `Remove label ${label}`,
                "data-ocid": "tasks.label.remove_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 9 })
              }
            )
          ]
        },
        label
      )),
      labels.length === 0 && !canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] text-muted-foreground", children: "No labels" })
    ] }),
    canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          value: newLabel,
          onChange: (e) => setNewLabel(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addLabel();
            }
          },
          placeholder: "Add label...",
          className: "flex-1 h-7 px-2 rounded border border-input text-[11px] outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 bg-background text-foreground",
          "data-ocid": "tasks.label.input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: addLabel,
          className: "w-7 h-7 rounded border border-input flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
          "data-ocid": "tasks.label.add_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 11 })
        }
      )
    ] })
  ] });
}
function FilterDropdown({
  label,
  value,
  options,
  onSelect,
  active
}) {
  const [open, setOpen] = reactExports.useState(false);
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target))
        setOpen(false);
    }
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);
  const selected = options.find((o) => o.value === value);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "relative", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((v) => !v),
        className: cn(
          "flex items-center gap-1.5 h-7 px-2.5 rounded-md border text-[12px] font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
          active ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"
        ),
        "data-ocid": "tasks.filter.toggle",
        children: [
          selected ? selected.label : label,
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 11, className: "opacity-50" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute top-full left-0 mt-1 z-30 bg-card border border-border rounded-lg shadow-md min-w-[140px] py-1",
        style: {
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          visibility: open ? "visible" : "hidden",
          transition: "opacity 0.15s ease"
        },
        "data-ocid": "tasks.filter.dropdown_menu",
        children: options.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              onSelect(opt.value);
              setOpen(false);
            },
            className: cn(
              "w-full text-left px-3 py-1.5 text-[12px] hover:bg-muted transition-colors duration-150",
              value === opt.value ? "font-semibold text-primary" : "text-foreground"
            ),
            children: opt.label
          },
          opt.value
        ))
      }
    )
  ] });
}
function SubtasksSection({
  task,
  canEdit,
  onUpdate
}) {
  const [newSubtaskTitle, setNewSubtaskTitle] = reactExports.useState("");
  const subtasks = task.subtasks ?? [];
  const doneCount = subtasks.filter((s) => s.done).length;
  const addSubtask = () => {
    const title = newSubtaskTitle.trim();
    if (!title) return;
    const newSub = { id: `st-${Date.now()}`, title, done: false };
    onUpdate({ ...task, subtasks: [...subtasks, newSub] });
    setNewSubtaskTitle("");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground uppercase tracking-wide font-medium", children: "Subtasks" }),
      subtasks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: "text-[10px] font-semibold px-1.5 py-0.5 rounded-full",
          style: {
            background: doneCount === subtasks.length ? SUBTASK_DONE_COLOR_FAINT : SUBTASK_COUNTER_BG,
            color: doneCount === subtasks.length ? SUBTASK_DONE_COLOR : SUBTASK_COUNTER_COLOR
          },
          children: [
            doneCount,
            "/",
            subtasks.length,
            " done"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: subtasks.map((sub) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-2 group/sub py-1 rounded px-1 hover:bg-muted/50 transition-colors duration-150",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => canEdit && onUpdate({
                ...task,
                subtasks: subtasks.map(
                  (s) => s.id === sub.id ? { ...s, done: !s.done } : s
                )
              }),
              className: "flex-shrink-0 w-4 h-4 rounded border flex items-center justify-center transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
              "aria-label": `${sub.done ? "Mark incomplete" : "Mark complete"}: ${sub.title}`,
              "aria-checked": sub.done,
              style: {
                background: sub.done ? SUBTASK_DONE_COLOR : void 0,
                borderColor: sub.done ? SUBTASK_DONE_COLOR : void 0,
                cursor: canEdit ? "pointer" : "default"
              },
              "data-ocid": "tasks.subtask.checkbox",
              children: sub.done && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "svg",
                {
                  width: "8",
                  height: "8",
                  viewBox: "0 0 8 8",
                  fill: "none",
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "path",
                    {
                      d: "M1.5 4L3 5.5L6.5 2",
                      stroke: "white",
                      strokeWidth: "1.5",
                      strokeLinecap: "round",
                      strokeLinejoin: "round"
                    }
                  )
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: cn(
                "flex-1 text-[12px] leading-snug",
                sub.done ? "line-through text-muted-foreground" : "text-foreground"
              ),
              children: sub.title
            }
          ),
          canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdate({
                ...task,
                subtasks: subtasks.filter((s) => s.id !== sub.id)
              }),
              className: "flex-shrink-0 w-5 h-5 rounded flex items-center justify-center opacity-0 group-hover/sub:opacity-100 text-muted-foreground hover:text-destructive transition-opacity duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
              "data-ocid": "tasks.subtask.delete_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 10 })
            }
          )
        ]
      },
      sub.id
    )) }),
    canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          value: newSubtaskTitle,
          onChange: (e) => setNewSubtaskTitle(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addSubtask();
            }
          },
          placeholder: "Add a subtask...",
          className: "flex-1 h-7 px-2 rounded border border-input text-[11px] outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 bg-background text-foreground",
          "data-ocid": "tasks.subtask.input"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: addSubtask,
          className: "w-7 h-7 rounded border border-input flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
          "data-ocid": "tasks.subtask.add_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 11 })
        }
      )
    ] })
  ] });
}
function TasksPage() {
  const { canEdit } = useEffectiveRole();
  const { backend: actor, isFetching } = useBackend();
  const { activeProjectId } = useWorkspace();
  const toast = useToast();
  const isMobile = useIsMobile();
  const [tasks, setTasks] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [newTaskInput, setNewTaskInput] = reactExports.useState({});
  const [selectedTask, setSelectedTask] = reactExports.useState(null);
  const [draggedTaskId, setDraggedTaskId] = reactExports.useState(null);
  const [dragOverCol, setDragOverCol] = reactExports.useState(null);
  const [filters, setFilters] = reactExports.useState(loadFiltersFromStorage);
  const [selectedIds, setSelectedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const [bulkDropdownOpen, setBulkDropdownOpen] = reactExports.useState(false);
  const [sortBy, setSortBy] = reactExports.useState("created");
  const [mobileColIdx, setMobileColIdx] = reactExports.useState(0);
  const lastFocusedCardRef = reactExports.useRef(null);
  const detailPanelRef = reactExports.useRef(null);
  const [colPageSize, setColPageSize] = reactExports.useState(
    () => Object.fromEntries(COLUMNS.map((c) => [c.id, 25]))
  );
  const [memberNames, setMemberNames] = reactExports.useState([]);
  const firstInputRef = reactExports.useRef(null);
  const bulkDropdownRef = reactExports.useRef(null);
  const updateTimerRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const [result, members] = await Promise.all([
          actor.getTasks(),
          actor.getWorkspaceMembers()
        ]);
        if (!cancelled) {
          setTasks(result);
          const names = members.map((m) => m.displayName ?? String(m.id));
          const withYou = ["You", ...names.filter((n) => n !== "You")];
          setMemberNames(withYou);
          setIsLoading(false);
        }
      } catch (err) {
        toast.error(toastMessage(err, "load tasks"), {
          category: "polling-tasks"
        });
        if (!cancelled) setIsLoading(false);
      }
    }
    async function loadSort() {
      var _a;
      try {
        const actorAny = actor;
        const settings = await ((_a = actorAny.getWorkspaceSettings) == null ? void 0 : _a.call(actorAny));
        if (settings == null ? void 0 : settings.taskSortBy) {
          const saved = SORT_OPTIONS.find(
            (o) => o.value === settings.taskSortBy
          );
          if (saved) setSortBy(saved.value);
        }
      } catch {
      }
    }
    load();
    loadSort();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, toast]);
  const handleSortChange = async (newSort) => {
    var _a;
    setSortBy(newSort);
    try {
      const actorAny = actor;
      await ((_a = actorAny.updateWorkspaceSettings) == null ? void 0 : _a.call(actorAny, newSort));
    } catch {
    }
  };
  const allLabels = Array.from(
    new Set(tasks.flatMap((t) => t.labels ?? []))
  ).sort();
  function getFilteredAndSortedTasks(status) {
    const filtered = applyFilters(
      tasks.filter((t) => t.status === status),
      filters
    );
    return sortTasks(filtered, sortBy);
  }
  const addTask = async (status) => {
    var _a;
    const title = (_a = newTaskInput[status]) == null ? void 0 : _a.trim();
    if (!title || !actor) return;
    const task = {
      id: `task-${Date.now()}`,
      boardId: "board-1",
      projectId: activeProjectId ?? "",
      title,
      description: "",
      status,
      priority: "medium",
      assignee: "",
      dueDate: "",
      labels: [],
      subtasks: []
    };
    setTasks((prev) => [...prev, task]);
    setNewTaskInput((prev) => ({ ...prev, [status]: "" }));
    try {
      await actor.createTask(task);
    } catch (err) {
      toast.error(toastMessage(err, "create task"));
    }
  };
  const updateTask = reactExports.useCallback(
    (updated) => {
      setTasks((prev) => prev.map((t) => t.id === updated.id ? updated : t));
      setSelectedTask(updated);
      if (updateTimerRef.current) clearTimeout(updateTimerRef.current);
      updateTimerRef.current = setTimeout(async () => {
        try {
          await (actor == null ? void 0 : actor.updateTask(updated));
        } catch (err) {
          toast.error(toastMessage(err, "save task changes"));
        }
      }, 400);
    },
    [actor, toast]
  );
  const deleteTask = async (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setSelectedTask(null);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    try {
      await (actor == null ? void 0 : actor.deleteTask(id));
    } catch (err) {
      toast.error(toastMessage(err, "delete task"));
    }
  };
  const handleDrop = async (colId) => {
    if (!draggedTaskId) return;
    const updatedTask = tasks.find((t) => t.id === draggedTaskId);
    setTasks(
      tasks.map((t) => t.id === draggedTaskId ? { ...t, status: colId } : t)
    );
    setDraggedTaskId(null);
    setDragOverCol(null);
    if (updatedTask && actor) {
      try {
        await actor.updateTask({ ...updatedTask, status: colId });
      } catch (err) {
        toast.error(toastMessage(err, "move task"));
      }
    }
  };
  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const toggleSelectColumn = (status) => {
    const colTasks = getFilteredAndSortedTasks(status);
    const allSelected = colTasks.every((t) => selectedIds.has(t.id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allSelected) {
        for (const t of colTasks) next.delete(t.id);
      } else {
        for (const t of colTasks) next.add(t.id);
      }
      return next;
    });
  };
  const bulkMove = async (status) => {
    const toUpdate = tasks.filter((t) => selectedIds.has(t.id));
    setTasks(
      (prev) => prev.map((t) => selectedIds.has(t.id) ? { ...t, status } : t)
    );
    setSelectedIds(/* @__PURE__ */ new Set());
    setBulkDropdownOpen(false);
    for (const t of toUpdate) {
      try {
        await (actor == null ? void 0 : actor.updateTask({ ...t, status }));
      } catch (err) {
        toast.error(toastMessage(err, "move task"));
      }
    }
  };
  const bulkDelete = async () => {
    const idsToDelete = Array.from(selectedIds);
    setTasks((prev) => prev.filter((t) => !selectedIds.has(t.id)));
    if (selectedTask && selectedIds.has(selectedTask.id)) setSelectedTask(null);
    setSelectedIds(/* @__PURE__ */ new Set());
    for (const id of idsToDelete) {
      try {
        await (actor == null ? void 0 : actor.deleteTask(id));
      } catch (err) {
        toast.error(toastMessage(err, "delete task"));
      }
    }
  };
  reactExports.useEffect(() => {
    if (!canEdit) return;
    function handler(e) {
      var _a;
      if (isInputFocused()) return;
      if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        (_a = firstInputRef.current) == null ? void 0 : _a.focus();
      } else if (e.key === "Escape") {
        setSelectedTask(null);
        setSelectedIds(/* @__PURE__ */ new Set());
      }
    }
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [canEdit]);
  reactExports.useEffect(() => {
    function handler(e) {
      if (bulkDropdownRef.current && !bulkDropdownRef.current.contains(e.target))
        setBulkDropdownOpen(false);
    }
    if (bulkDropdownOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [bulkDropdownOpen]);
  const setFiltersAndPersist = (updater) => {
    setFilters((prev) => {
      const next = updater(prev);
      saveFiltersToStorage(next);
      return next;
    });
  };
  const assigneeOptions = [
    { value: "", label: "All Assignees" },
    { value: "__unassigned__", label: "Unassigned" },
    ...memberNames.length > 0 ? memberNames.map((m) => ({ value: m, label: m })) : [{ value: "You", label: "You" }]
  ];
  const priorityOptions = [
    { value: "", label: "All Priorities" },
    { value: "high", label: "High" },
    { value: "medium", label: "Medium" },
    { value: "low", label: "Low" }
  ];
  const sortOptions = [
    { value: "", label: "Sort" },
    ...SORT_OPTIONS.map((o) => ({ value: o.value, label: o.label }))
  ];
  const filterActive = isFilterActive(filters);
  const hasSelection = selectedIds.size > 0;
  const panelVisible = selectedTask !== null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col h-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
    isMobile && panelVisible && selectedTask && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "absolute inset-0 z-20 bg-background flex flex-col",
        style: { opacity: 1, transition: "opacity 0.2s ease" },
        "data-ocid": "tasks.detail.mobile_panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-4 py-3.5 border-b border-border flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setSelectedTask(null),
                className: "flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                "data-ocid": "tasks.detail.mobile_back.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 16 }),
                  "Back"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[13px] text-foreground flex-1 text-center", children: "Task Details" }),
            canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => deleteTask(selectedTask.id),
                className: "w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                "data-ocid": "tasks.detail.delete_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DetailFields,
              {
                selectedTask,
                canEdit,
                updateTask,
                memberNames
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SubtasksSection,
              {
                task: selectedTask,
                canEdit,
                onUpdate: updateTask
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              LabelsSection,
              {
                task: selectedTask,
                canEdit,
                onUpdate: updateTask,
                onLabelsChanged: () => {
                }
              }
            )
          ] }),
          canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 border-t border-border flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSelectedTask(null),
              className: "w-full h-9 text-[13px] font-medium text-primary-foreground bg-primary rounded-lg transition-colors duration-150 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              "data-ocid": "tasks.detail.save_button",
              children: "Done"
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 md:px-6 py-4 md:py-6", children: [
      !canEdit && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(ReadOnlyBanner, {}),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(KanbanSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 mb-4 overflow-x-auto pb-1",
            style: { scrollbarWidth: "none" },
            "data-ocid": "tasks.filter.panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterDropdown,
                {
                  label: "Assignee",
                  value: filters.assignee,
                  options: assigneeOptions,
                  onSelect: (v) => setFiltersAndPersist((prev) => ({
                    ...prev,
                    assignee: v
                  })),
                  active: !!filters.assignee
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterDropdown,
                {
                  label: "Priority",
                  value: filters.priority,
                  options: priorityOptions,
                  onSelect: (v) => setFiltersAndPersist((prev) => ({
                    ...prev,
                    priority: v
                  })),
                  active: !!filters.priority
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "relative ml-auto flex-shrink-0",
                  "data-ocid": "tasks.sort.dropdown",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    FilterDropdown,
                    {
                      label: "Sort",
                      value: sortBy,
                      options: sortOptions,
                      onSelect: (v) => {
                        if (v) handleSortChange(v);
                      },
                      active: sortBy !== "created"
                    }
                  )
                }
              ),
              allLabels.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 flex-shrink-0", children: allLabels.map((label) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setFiltersAndPersist((prev) => ({
                    ...prev,
                    labels: prev.labels.includes(label) ? prev.labels.filter((l) => l !== label) : [...prev.labels, label]
                  })),
                  className: cn(
                    "h-7 px-2.5 rounded-full border text-[11px] font-medium transition-colors duration-150 flex-shrink-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                    filters.labels.includes(label) ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted"
                  ),
                  "data-ocid": "tasks.label.toggle",
                  children: label
                },
                label
              )) }),
              filterActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setFilters(EMPTY_FILTER);
                    saveFiltersToStorage(EMPTY_FILTER);
                  },
                  className: "h-7 px-2.5 rounded-md text-[11px] font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 border border-border transition-colors duration-150 flex-shrink-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                  "data-ocid": "tasks.filter.clear_button",
                  children: "Clear filters"
                }
              )
            ]
          }
        ),
        isMobile && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setMobileColIdx((i) => Math.max(0, i - 1)),
              disabled: mobileColIdx === 0,
              className: "w-8 h-8 flex items-center justify-center rounded-lg disabled:opacity-30 text-muted-foreground hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
              "aria-label": "Previous column",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 16 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: COLUMNS.map((col, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setMobileColIdx(idx),
              className: "flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
              style: {
                background: mobileColIdx === idx ? `${col.color}18` : "transparent",
                color: mobileColIdx === idx ? col.color : MUTED_TEXT_COLOR,
                border: `1px solid ${mobileColIdx === idx ? col.color : MUTED_COLOR}`
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: col.color }, children: col.icon }),
                col.label,
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-0.5 text-[10px]", children: [
                  "(",
                  getFilteredAndSortedTasks(col.id).length,
                  ")"
                ] })
              ]
            },
            col.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setMobileColIdx(
                (i) => Math.min(COLUMNS.length - 1, i + 1)
              ),
              disabled: mobileColIdx === COLUMNS.length - 1,
              className: "w-8 h-8 flex items-center justify-center rounded-lg disabled:opacity-30 text-muted-foreground hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
              "aria-label": "Next column",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              isMobile ? "flex flex-col gap-4" : "grid grid-cols-3 gap-4 w-full"
            ),
            children: COLUMNS.map((col, colArrayIdx) => {
              if (isMobile && colArrayIdx !== mobileColIdx) return null;
              const colTasks = getFilteredAndSortedTasks(col.id);
              const allColSelected = colTasks.length > 0 && colTasks.every((t) => selectedIds.has(t.id));
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "section",
                {
                  className: "flex flex-col rounded-xl border",
                  "aria-label": `${col.label} column`,
                  style: {
                    borderColor: dragOverCol === col.id ? col.color : void 0,
                    background: dragOverCol === col.id ? `${col.color}08` : void 0,
                    transition: "border-color 150ms ease, background-color 150ms ease"
                  },
                  onDragOver: (e) => {
                    e.preventDefault();
                    setDragOverCol(col.id);
                  },
                  onDragLeave: () => setDragOverCol(null),
                  onDrop: () => handleDrop(col.id),
                  "data-ocid": `tasks.${col.id}.table`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-2.5 border-b border-border", children: [
                      canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => toggleSelectColumn(col.id),
                          className: "w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                          "aria-label": `${allColSelected ? "Deselect" : "Select"} all ${col.label} tasks`,
                          "aria-checked": allColSelected,
                          style: {
                            background: allColSelected ? col.color : void 0,
                            borderColor: allColSelected ? col.color : void 0
                          },
                          "data-ocid": `tasks.${col.id}.select_all.checkbox`,
                          children: allColSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "svg",
                            {
                              width: "8",
                              height: "8",
                              viewBox: "0 0 8 8",
                              fill: "none",
                              "aria-hidden": "true",
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "path",
                                {
                                  d: "M1.5 4L3 5.5L6.5 2",
                                  stroke: "white",
                                  strokeWidth: "1.5",
                                  strokeLinecap: "round",
                                  strokeLinejoin: "round"
                                }
                              )
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: col.color }, children: col.icon }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground flex-1", children: col.label }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-[11px] font-semibold px-1.5 py-0.5 rounded-full",
                          style: {
                            background: `${col.color}18`,
                            color: col.color
                          },
                          children: colTasks.length
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-2 space-y-2 min-h-[80px]", children: [
                      colTasks.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground text-center py-4 select-none", children: "No tasks yet" }),
                      colTasks.slice(0, colPageSize[col.id] ?? 25).map((task, taskIdx) => {
                        var _a, _b;
                        const pm = PRIORITY_META[task.priority] ?? PRIORITY_META.medium;
                        const subtaskTotal = ((_a = task.subtasks) == null ? void 0 : _a.length) ?? 0;
                        const subtaskDone = ((_b = task.subtasks) == null ? void 0 : _b.filter((s) => s.done).length) ?? 0;
                        const overdue = isOverdue(task);
                        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            draggable: canEdit && !isMobile,
                            onDragStart: () => canEdit && !isMobile && setDraggedTaskId(task.id),
                            className: "flex gap-2 px-3 py-2.5 bg-card rounded-lg border border-border cursor-pointer hover:shadow-sm group/card",
                            style: {
                              borderColor: (selectedTask == null ? void 0 : selectedTask.id) === task.id ? col.color : selectedIds.has(task.id) ? SELECTION_BORDER_COLOR : overdue ? OVERDUE_BORDER_COLOR : void 0,
                              opacity: draggedTaskId === task.id ? 0.5 : 1,
                              transition: "border-color 150ms ease, opacity 150ms ease"
                            },
                            "data-ocid": `tasks.${col.id}.item.${taskIdx + 1}`,
                            children: [
                              canEdit && !isMobile && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "button",
                                {
                                  type: "button",
                                  onClick: (e) => {
                                    e.stopPropagation();
                                    toggleSelect(task.id);
                                  },
                                  className: "flex-shrink-0 w-4 h-4 rounded border flex items-center justify-center mt-0.5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                                  style: {
                                    background: selectedIds.has(task.id) ? SELECTION_FILL_COLOR : void 0,
                                    borderColor: selectedIds.has(task.id) ? SELECTION_FILL_COLOR : void 0
                                  },
                                  "data-ocid": `tasks.${col.id}.checkbox.${taskIdx + 1}`,
                                  children: selectedIds.has(task.id) && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "svg",
                                    {
                                      width: "8",
                                      height: "8",
                                      viewBox: "0 0 8 8",
                                      fill: "none",
                                      "aria-hidden": "true",
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "path",
                                        {
                                          d: "M1.5 4L3 5.5L6.5 2",
                                          stroke: "white",
                                          strokeWidth: "1.5",
                                          strokeLinecap: "round",
                                          strokeLinejoin: "round"
                                        }
                                      )
                                    }
                                  )
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "button",
                                {
                                  type: "button",
                                  ref: (el) => {
                                    if ((selectedTask == null ? void 0 : selectedTask.id) === task.id) {
                                      lastFocusedCardRef.current = el;
                                    }
                                  },
                                  onClick: (e) => {
                                    lastFocusedCardRef.current = e.currentTarget;
                                    setSelectedTask(task);
                                    setTimeout(() => {
                                      var _a2;
                                      (_a2 = detailPanelRef.current) == null ? void 0 : _a2.focus();
                                    }, 50);
                                  },
                                  onKeyDown: (e) => {
                                    if (e.key === "Enter" || e.key === " ") {
                                      e.preventDefault();
                                      lastFocusedCardRef.current = e.currentTarget;
                                      setSelectedTask(task);
                                      setTimeout(() => {
                                        var _a2;
                                        (_a2 = detailPanelRef.current) == null ? void 0 : _a2.focus();
                                      }, 50);
                                    }
                                  },
                                  "aria-expanded": (selectedTask == null ? void 0 : selectedTask.id) === task.id,
                                  "aria-label": `Open details for ${task.title}`,
                                  className: "flex-1 min-w-0 text-left focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 rounded",
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-foreground leading-snug mb-2", children: task.title }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "span",
                                        {
                                          className: "text-[10px] font-semibold px-1.5 py-0.5 rounded",
                                          style: {
                                            background: pm.bg,
                                            color: pm.text
                                          },
                                          children: pm.label
                                        }
                                      ),
                                      overdue && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-destructive/10 text-destructive", children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 8 }),
                                        "Overdue"
                                      ] }),
                                      task.assignee && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: task.assignee }),
                                      task.dueDate && !overdue && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground ml-auto", children: task.dueDate })
                                    ] }),
                                    task.labels && task.labels.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 mt-2", children: task.labels.map((label) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "span",
                                      {
                                        className: "text-[9px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground font-medium",
                                        children: label
                                      },
                                      label
                                    )) }),
                                    subtaskTotal > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-2", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-1 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "div",
                                        {
                                          className: "h-full rounded-full",
                                          style: {
                                            width: `${subtaskDone / subtaskTotal * 100}%`,
                                            background: subtaskDone === subtaskTotal ? SUBTASK_DONE_COLOR : SUBTASK_IN_PROGRESS_COLOR,
                                            transition: "width 200ms ease"
                                          }
                                        }
                                      ) }),
                                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[9px] text-muted-foreground font-medium", children: [
                                        subtaskDone,
                                        "/",
                                        subtaskTotal
                                      ] })
                                    ] })
                                  ]
                                }
                              )
                            ]
                          },
                          task.id
                        );
                      }),
                      colTasks.length > (colPageSize[col.id] ?? 25) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => setColPageSize((prev) => ({
                            ...prev,
                            [col.id]: (prev[col.id] ?? 25) + 25
                          })),
                          className: "w-full h-8 text-[12px] font-medium text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                          "aria-label": `Load more ${col.label} tasks`,
                          "data-ocid": `tasks.${col.id}.load_more`,
                          children: [
                            "Load 25 more (",
                            colTasks.length - (colPageSize[col.id] ?? 25),
                            " ",
                            "remaining)"
                          ]
                        }
                      )
                    ] }),
                    canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          ref: col.id === "todo" ? firstInputRef : void 0,
                          value: newTaskInput[col.id] ?? "",
                          onChange: (e) => setNewTaskInput((prev) => ({
                            ...prev,
                            [col.id]: e.target.value
                          })),
                          onKeyDown: (e) => {
                            if (e.key === "Enter") addTask(col.id);
                          },
                          placeholder: "Add a task...",
                          "aria-label": `Add task to ${col.label}`,
                          className: "flex-1 h-8 px-2.5 rounded-lg border border-input text-[12px] outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 bg-background text-foreground transition-colors duration-150",
                          "data-ocid": `tasks.${col.id}.input`
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => addTask(col.id),
                          className: "w-8 h-8 rounded-lg border border-input flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                          "aria-label": `Add task to ${col.label}`,
                          "data-ocid": `tasks.${col.id}.add_button`,
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 })
                        }
                      )
                    ] }) })
                  ]
                },
                col.id
              );
            })
          }
        )
      ] })
    ] }) }),
    !isMobile && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: detailPanelRef,
        className: "flex-shrink-0 border-l border-border flex flex-col bg-card focus-visible:outline-none",
        tabIndex: -1,
        style: {
          width: "320px",
          opacity: panelVisible ? 1 : 0,
          pointerEvents: panelVisible ? "auto" : "none",
          visibility: panelVisible ? "visible" : "hidden",
          transition: "opacity 0.2s ease"
        },
        "data-ocid": "tasks.detail.panel",
        children: selectedTask && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3.5 border-b border-border flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[13px] text-foreground", children: "Task Details" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
              canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => deleteTask(selectedTask.id),
                  className: "w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  "aria-label": "Delete task",
                  "data-ocid": "tasks.detail.delete_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setSelectedTask(null);
                    setTimeout(
                      () => {
                        var _a;
                        return (_a = lastFocusedCardRef.current) == null ? void 0 : _a.focus();
                      },
                      50
                    );
                  },
                  className: "w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  "aria-label": "Close task details",
                  "data-ocid": "tasks.detail.close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DetailFields,
              {
                selectedTask,
                canEdit,
                updateTask,
                memberNames
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SubtasksSection,
              {
                task: selectedTask,
                canEdit,
                onUpdate: updateTask
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              LabelsSection,
              {
                task: selectedTask,
                canEdit,
                onUpdate: updateTask,
                onLabelsChanged: () => {
                }
              }
            )
          ] }),
          canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 border-t border-border flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSelectedTask(null),
              className: "w-full h-9 text-[13px] font-medium text-primary-foreground bg-primary rounded-lg transition-colors duration-150 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              "data-ocid": "tasks.detail.save_button",
              children: "Done"
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed bottom-0 left-0 right-0 z-[60] flex items-center justify-center pb-4 pointer-events-none",
        style: {
          opacity: hasSelection ? 1 : 0,
          visibility: hasSelection ? "visible" : "hidden",
          transition: "opacity 0.2s ease"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border border-border bg-card pointer-events-auto",
            "data-ocid": "tasks.bulk.panel",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[13px] font-semibold text-foreground", children: [
                selectedIds.size,
                " selected"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-4 bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: bulkDropdownRef, className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setBulkDropdownOpen((v) => !v),
                    className: "flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border text-[12px] font-medium text-foreground hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                    "data-ocid": "tasks.bulk.select",
                    children: [
                      "Move to ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 11, className: "opacity-50" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute bottom-full left-0 mb-1 z-10 bg-card border border-border rounded-lg shadow-md min-w-[140px] py-1",
                    style: {
                      opacity: bulkDropdownOpen ? 1 : 0,
                      pointerEvents: bulkDropdownOpen ? "auto" : "none",
                      visibility: bulkDropdownOpen ? "visible" : "hidden",
                      transition: "opacity 0.15s ease"
                    },
                    "data-ocid": "tasks.bulk.dropdown_menu",
                    children: COLUMNS.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => bulkMove(col.id),
                        className: "w-full text-left px-3 py-1.5 text-[12px] text-foreground hover:bg-muted transition-colors duration-150",
                        children: col.label
                      },
                      col.id
                    ))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: bulkDelete,
                  className: "flex items-center gap-1.5 h-8 px-3 rounded-lg text-[12px] font-medium text-destructive hover:bg-destructive/10 transition-colors duration-150 border border-destructive/30 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                  "data-ocid": "tasks.bulk.delete_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 12 }),
                    " Delete"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-4 bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setSelectedIds(/* @__PURE__ */ new Set()),
                  className: "w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                  "data-ocid": "tasks.bulk.close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
                }
              )
            ]
          }
        )
      }
    )
  ] }) });
}
function DetailFields({
  selectedTask,
  canEdit,
  updateTask,
  memberNames
}) {
  const pm = PRIORITY_META[selectedTask.priority] ?? PRIORITY_META.medium;
  const overdue = isOverdue(selectedTask);
  const inputCls = "w-full h-9 px-3 rounded-lg border border-input text-[13px] outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 bg-background text-foreground transition-colors duration-150";
  const labelCls = "text-[11px] text-muted-foreground uppercase tracking-wide font-medium mb-1.5 block";
  const assigneeList = memberNames.length > 0 ? memberNames : ["You"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    overdue && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-destructive/8 border border-destructive/20 text-[12px] text-destructive font-medium", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
      "This task is overdue"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: labelCls, children: "Title" }),
      canEdit ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          value: selectedTask.title,
          onChange: (e) => updateTask({ ...selectedTask, title: e.target.value }),
          className: cn(inputCls, "font-medium"),
          "data-ocid": "tasks.detail.title.input"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13px] font-medium text-foreground", children: selectedTask.title })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: labelCls, children: "Description" }),
      canEdit ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          value: selectedTask.description ?? "",
          onChange: (e) => updateTask({ ...selectedTask, description: e.target.value }),
          placeholder: "Add a description...",
          rows: 3,
          className: "w-full px-3 py-2 rounded-lg border border-input text-[13px] outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 bg-background text-foreground resize-none transition-colors duration-150",
          "data-ocid": "tasks.detail.description.textarea"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13px] text-muted-foreground", children: selectedTask.description || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground italic", children: "No description" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: labelCls, children: "Status" }),
      canEdit ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: selectedTask.status,
          onChange: (e) => updateTask({ ...selectedTask, status: e.target.value }),
          className: cn(inputCls, "cursor-pointer"),
          "data-ocid": "tasks.detail.status.select",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "todo", children: "To Do" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "inProgress", children: "In Progress" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "done", children: "Done" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13px] text-foreground capitalize", children: selectedTask.status })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: labelCls, children: "Priority" }),
      canEdit ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: selectedTask.priority,
          onChange: (e) => updateTask({ ...selectedTask, priority: e.target.value }),
          className: cn(inputCls, "cursor-pointer"),
          "data-ocid": "tasks.detail.priority.select",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "low", children: "Low" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "medium", children: "Medium" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "high", children: "High" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "inline-flex text-[12px] font-semibold px-2 py-0.5 rounded",
          style: { background: pm.bg, color: pm.text },
          children: pm.label
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: labelCls, children: "Assignee" }),
      canEdit ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          value: selectedTask.assignee ?? "",
          onChange: (e) => updateTask({ ...selectedTask, assignee: e.target.value }),
          className: cn(inputCls, "cursor-pointer"),
          "data-ocid": "tasks.detail.assignee.select",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Unassigned" }),
            assigneeList.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: m, children: m }, m))
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13px] text-foreground", children: selectedTask.assignee || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground italic", children: "Unassigned" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: labelCls, children: "Due Date" }),
      canEdit ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "date",
          value: formatDateValue(selectedTask.dueDate),
          onChange: (e) => {
            const val = e.target.value;
            updateTask({
              ...selectedTask,
              dueDate: val ? formatDateLabel(val) : ""
            });
          },
          className: inputCls,
          "data-ocid": "tasks.detail.due_date.input"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[13px] text-foreground", children: selectedTask.dueDate || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground italic", children: "No due date" }) })
    ] })
  ] });
}
const TasksPage_default = reactExports.memo(TasksPage);
export {
  TasksPage_default as default
};
