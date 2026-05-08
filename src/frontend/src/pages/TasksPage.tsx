import { cn } from "@/lib/utils";
import {
  AlertCircle,
  CheckCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  Loader2,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import type { Subtask, Task } from "../backend.d";
import { useToast } from "../components/Toast";
import { ReadOnlyBanner, useEffectiveRole } from "../context/RoleContext";
import { useWorkspace } from "../context/WorkspaceContext";
import { useIsMobile } from "../hooks/use-mobile";
import { useBackend } from "../hooks/useBackend";
import {
  MUTED_COLOR,
  MUTED_TEXT_COLOR,
  OVERDUE_BORDER_COLOR,
  PRIORITY_COLORS,
  SELECTION_BORDER_COLOR,
  SELECTION_FILL_COLOR,
  SUBTASK_COUNTER_BG,
  SUBTASK_COUNTER_COLOR,
  SUBTASK_DONE_COLOR,
  SUBTASK_DONE_COLOR_FAINT,
  SUBTASK_IN_PROGRESS_COLOR,
  TASK_STATUS_COLORS,
} from "../utils/appColors";
import { toastMessage } from "../utils/errorHelpers";

// ─── Types & Constants ────────────────────────────────────────────────────────

const COLUMNS: {
  id: Task["status"];
  label: string;
  icon: React.ReactNode;
  color: string;
}[] = [
  {
    id: "todo",
    label: "To Do",
    icon: <Circle size={13} />,
    color: TASK_STATUS_COLORS.todo,
  },
  {
    id: "inProgress",
    label: "In Progress",
    icon: <Loader2 size={13} />,
    color: TASK_STATUS_COLORS.inProgress,
  },
  {
    id: "done",
    label: "Done",
    icon: <CheckCircle size={13} />,
    color: TASK_STATUS_COLORS.done,
  },
];

// Use centralized PRIORITY_COLORS from appColors.ts
const PRIORITY_META = PRIORITY_COLORS;

const SORT_OPTIONS = [
  { value: "created", label: "Created" },
  { value: "dueDate", label: "Due Date" },
  { value: "priority", label: "Priority" },
  { value: "assignee", label: "Assignee" },
] as const;

type SortBy = (typeof SORT_OPTIONS)[number]["value"];

const PRIORITY_ORDER: Record<string, number> = { high: 0, medium: 1, low: 2 };

const FILTERS_LS_KEY = "tw_tasks_filters";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDateValue(dateStr: string | undefined): string {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().split("T")[0];
}

function formatDateLabel(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00`);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isOverdue(task: Task): boolean {
  if (!task.dueDate || task.status === "done") return false;
  const d = new Date(task.dueDate);
  if (Number.isNaN(d.getTime())) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return d < today;
}

function isInputFocused(): boolean {
  const el = document.activeElement;
  if (!el) return false;
  const tag = el.tagName.toLowerCase();
  return (
    tag === "input" ||
    tag === "textarea" ||
    tag === "select" ||
    (el as HTMLElement).isContentEditable
  );
}

function sortTasks(tasks: Task[], sortBy: SortBy): Task[] {
  return [...tasks].sort((a, b) => {
    switch (sortBy) {
      case "dueDate": {
        const aDate = a.dueDate
          ? new Date(a.dueDate).getTime()
          : Number.POSITIVE_INFINITY;
        const bDate = b.dueDate
          ? new Date(b.dueDate).getTime()
          : Number.POSITIVE_INFINITY;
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
        return 0; // created: keep insertion order
    }
  });
}

// ─── Filter state ─────────────────────────────────────────────────────────────

interface FilterState {
  assignee: string;
  priority: string;
  labels: string[];
}

const EMPTY_FILTER: FilterState = { assignee: "", priority: "", labels: [] };

function isFilterActive(f: FilterState): boolean {
  return f.assignee !== "" || f.priority !== "" || f.labels.length > 0;
}

function applyFilters(tasks: Task[], f: FilterState): Task[] {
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

function loadFiltersFromStorage(): FilterState {
  try {
    const raw = localStorage.getItem(FILTERS_LS_KEY);
    if (raw) return JSON.parse(raw) as FilterState;
  } catch {
    /* ignore */
  }
  return EMPTY_FILTER;
}

function saveFiltersToStorage(f: FilterState): void {
  try {
    localStorage.setItem(FILTERS_LS_KEY, JSON.stringify(f));
  } catch {
    /* ignore */
  }
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function KanbanSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {[0, 1, 2].map((colIdx) => (
        <div
          key={colIdx}
          className="flex flex-col rounded-xl border border-border bg-muted/20"
        >
          <div className="flex items-center gap-2 px-3 py-2.5 border-b border-border">
            <div className="h-3 w-16 rounded bg-muted animate-pulse" />
            <div className="ml-auto h-4 w-5 rounded-full bg-muted animate-pulse" />
          </div>
          <div className="flex-1 p-2 space-y-2 min-h-[80px]">
            {["card-0", "card-1", ...(colIdx === 0 ? ["card-2"] : [])].map(
              (k) => (
                <div
                  key={k}
                  className="px-3 py-2.5 bg-card rounded-lg border border-border"
                >
                  <div className="h-3 w-4/5 rounded bg-muted animate-pulse mb-2" />
                  <div className="flex gap-1.5">
                    <div className="h-4 w-10 rounded bg-muted animate-pulse" />
                    <div className="h-4 w-16 rounded bg-muted animate-pulse" />
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Labels Section ───────────────────────────────────────────────────────────

function LabelsSection({
  task,
  canEdit,
  onUpdate,
  onLabelsChanged,
}: {
  task: Task;
  canEdit: boolean;
  onUpdate: (updated: Task) => void;
  onLabelsChanged: () => void;
}) {
  const [newLabel, setNewLabel] = useState("");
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

  const removeLabel = (label: string) => {
    onUpdate({ ...task, labels: labels.filter((l) => l !== label) });
    onLabelsChanged();
  };

  return (
    <div>
      <span className="text-[11px] text-muted-foreground uppercase tracking-wide font-medium mb-1.5 block">
        Labels
      </span>
      <div className="flex flex-wrap gap-1.5 mb-2">
        {labels.map((label) => (
          <span
            key={label}
            className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-medium"
          >
            {label}
            {canEdit && (
              <button
                type="button"
                onClick={() => removeLabel(label)}
                className="w-3 h-3 flex items-center justify-center text-muted-foreground hover:text-destructive transition-opacity duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                aria-label={`Remove label ${label}`}
                data-ocid="tasks.label.remove_button"
              >
                <X size={9} />
              </button>
            )}
          </span>
        ))}
        {labels.length === 0 && !canEdit && (
          <span className="text-[12px] text-muted-foreground">No labels</span>
        )}
      </div>
      {canEdit && (
        <div className="flex items-center gap-1.5">
          <input
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addLabel();
              }
            }}
            placeholder="Add label..."
            className="flex-1 h-7 px-2 rounded border border-input text-[11px] outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 bg-background text-foreground"
            data-ocid="tasks.label.input"
          />
          <button
            type="button"
            onClick={addLabel}
            className="w-7 h-7 rounded border border-input flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
            data-ocid="tasks.label.add_button"
          >
            <Plus size={11} />
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function FilterDropdown({
  label,
  value,
  options,
  onSelect,
  active,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onSelect: (v: string) => void;
  active: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    if (open) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const selected = options.find((o) => o.value === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex items-center gap-1.5 h-7 px-2.5 rounded-md border text-[12px] font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
          active
            ? "border-primary bg-primary/10 text-primary"
            : "border-border text-muted-foreground hover:bg-muted hover:text-foreground",
        )}
        data-ocid="tasks.filter.toggle"
      >
        {selected ? selected.label : label}
        <ChevronDown size={11} className="opacity-50" />
      </button>
      <div
        className="absolute top-full left-0 mt-1 z-30 bg-card border border-border rounded-lg shadow-md min-w-[140px] py-1"
        style={{
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          visibility: open ? "visible" : "hidden",
          transition: "opacity 0.15s ease",
        }}
        data-ocid="tasks.filter.dropdown_menu"
      >
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => {
              onSelect(opt.value);
              setOpen(false);
            }}
            className={cn(
              "w-full text-left px-3 py-1.5 text-[12px] hover:bg-muted transition-colors duration-150",
              value === opt.value
                ? "font-semibold text-primary"
                : "text-foreground",
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function SubtasksSection({
  task,
  canEdit,
  onUpdate,
}: {
  task: Task;
  canEdit: boolean;
  onUpdate: (updated: Task) => void;
}) {
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("");
  const subtasks = task.subtasks ?? [];
  const doneCount = subtasks.filter((s) => s.done).length;

  const addSubtask = () => {
    const title = newSubtaskTitle.trim();
    if (!title) return;
    const newSub: Subtask = { id: `st-${Date.now()}`, title, done: false };
    onUpdate({ ...task, subtasks: [...subtasks, newSub] });
    setNewSubtaskTitle("");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] text-muted-foreground uppercase tracking-wide font-medium">
          Subtasks
        </span>
        {subtasks.length > 0 && (
          <span
            className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
            style={{
              background:
                doneCount === subtasks.length
                  ? SUBTASK_DONE_COLOR_FAINT
                  : SUBTASK_COUNTER_BG,
              color:
                doneCount === subtasks.length
                  ? SUBTASK_DONE_COLOR
                  : SUBTASK_COUNTER_COLOR,
            }}
          >
            {doneCount}/{subtasks.length} done
          </span>
        )}
      </div>
      <div className="space-y-1">
        {subtasks.map((sub) => (
          <div
            key={sub.id}
            className="flex items-center gap-2 group/sub py-1 rounded px-1 hover:bg-muted/50 transition-colors duration-150"
          >
            <button
              type="button"
              onClick={() =>
                canEdit &&
                onUpdate({
                  ...task,
                  subtasks: subtasks.map((s) =>
                    s.id === sub.id ? { ...s, done: !s.done } : s,
                  ),
                })
              }
              className="flex-shrink-0 w-4 h-4 rounded border flex items-center justify-center transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
              aria-label={`${sub.done ? "Mark incomplete" : "Mark complete"}: ${sub.title}`}
              aria-checked={sub.done}
              style={{
                background: sub.done ? SUBTASK_DONE_COLOR : undefined,
                borderColor: sub.done ? SUBTASK_DONE_COLOR : undefined,
                cursor: canEdit ? "pointer" : "default",
              }}
              data-ocid="tasks.subtask.checkbox"
            >
              {sub.done && (
                <svg
                  width="8"
                  height="8"
                  viewBox="0 0 8 8"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1.5 4L3 5.5L6.5 2"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
            <span
              className={cn(
                "flex-1 text-[12px] leading-snug",
                sub.done
                  ? "line-through text-muted-foreground"
                  : "text-foreground",
              )}
            >
              {sub.title}
            </span>
            {canEdit && (
              <button
                type="button"
                onClick={() =>
                  onUpdate({
                    ...task,
                    subtasks: subtasks.filter((s) => s.id !== sub.id),
                  })
                }
                className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center opacity-0 group-hover/sub:opacity-100 text-muted-foreground hover:text-destructive transition-opacity duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                data-ocid="tasks.subtask.delete_button"
              >
                <Trash2 size={10} />
              </button>
            )}
          </div>
        ))}
      </div>
      {canEdit && (
        <div className="flex items-center gap-1.5 mt-2">
          <input
            value={newSubtaskTitle}
            onChange={(e) => setNewSubtaskTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSubtask();
              }
            }}
            placeholder="Add a subtask..."
            className="flex-1 h-7 px-2 rounded border border-input text-[11px] outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 bg-background text-foreground"
            data-ocid="tasks.subtask.input"
          />
          <button
            type="button"
            onClick={addSubtask}
            className="w-7 h-7 rounded border border-input flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
            data-ocid="tasks.subtask.add_button"
          >
            <Plus size={11} />
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

function TasksPage() {
  const { canEdit } = useEffectiveRole();
  const { backend: actor, isFetching } = useBackend();
  const { activeProjectId } = useWorkspace();
  const toast = useToast();
  const isMobile = useIsMobile();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newTaskInput, setNewTaskInput] = useState<Record<string, string>>({});
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dragOverCol, setDragOverCol] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>(loadFiltersFromStorage);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [bulkDropdownOpen, setBulkDropdownOpen] = useState(false);
  const [sortBy, setSortBy] = useState<SortBy>("created");
  // Mobile: active column index for scroll-snap
  const [mobileColIdx, setMobileColIdx] = useState(0);
  // Focus management: track which card opened the detail panel
  const lastFocusedCardRef = useRef<HTMLButtonElement | null>(null);
  const detailPanelRef = useRef<HTMLDivElement>(null);
  // Pagination: visible count per kanban column (keyed by column id)
  const [colPageSize, setColPageSize] = useState<Record<string, number>>(() =>
    Object.fromEntries(COLUMNS.map((c) => [c.id, 25])),
  );
  // Real workspace members for assignee dropdown
  const [memberNames, setMemberNames] = useState<string[]>([]);
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const bulkDropdownRef = useRef<HTMLDivElement>(null);
  const updateTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load tasks and workspace members
  useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const [result, members] = await Promise.all([
          actor!.getTasks(),
          actor!.getWorkspaceMembers(),
        ]);
        if (!cancelled) {
          setTasks(result);
          // Determine names: "You" plus other member display names
          const names = members.map((m) => m.displayName ?? String(m.id));
          // Ensure "You" is always first
          const withYou = ["You", ...names.filter((n) => n !== "You")];
          setMemberNames(withYou);
          setIsLoading(false);
        }
      } catch (err) {
        toast.error(toastMessage(err, "load tasks"), {
          category: "polling-tasks",
        });
        if (!cancelled) setIsLoading(false);
      }
    }

    // Also try to restore saved sort preference
    async function loadSort() {
      try {
        const actorAny = actor as unknown as {
          getWorkspaceSettings?: () => Promise<{ taskSortBy?: string }>;
        };
        const settings = await actorAny.getWorkspaceSettings?.();
        if (settings?.taskSortBy) {
          const saved = SORT_OPTIONS.find(
            (o) => o.value === settings.taskSortBy,
          );
          if (saved) setSortBy(saved.value as SortBy);
        }
      } catch {
        // ignore — getWorkspaceSettings may not exist on all backends
      }
    }

    load();
    loadSort();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, toast]);

  const handleSortChange = async (newSort: SortBy) => {
    setSortBy(newSort);
    try {
      const actorAny = actor as unknown as {
        updateWorkspaceSettings?: (s: string) => Promise<void>;
      };
      await actorAny.updateWorkspaceSettings?.(newSort);
    } catch {
      // persist failure is non-critical
    }
  };

  const allLabels = Array.from(
    new Set(tasks.flatMap((t) => t.labels ?? [])),
  ).sort();

  function getFilteredAndSortedTasks(status: string): Task[] {
    const filtered = applyFilters(
      tasks.filter((t) => t.status === status),
      filters,
    );
    return sortTasks(filtered, sortBy);
  }

  const addTask = async (status: string) => {
    const title = newTaskInput[status]?.trim();
    if (!title || !actor) return;
    const task: Task = {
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
      subtasks: [],
    };
    setTasks((prev) => [...prev, task]);
    setNewTaskInput((prev) => ({ ...prev, [status]: "" }));
    try {
      await actor.createTask(task);
    } catch (err) {
      toast.error(toastMessage(err, "create task"));
    }
  };

  const updateTask = useCallback(
    (updated: Task) => {
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      setSelectedTask(updated);
      if (updateTimerRef.current) clearTimeout(updateTimerRef.current);
      updateTimerRef.current = setTimeout(async () => {
        try {
          await actor?.updateTask(updated);
        } catch (err) {
          toast.error(toastMessage(err, "save task changes"));
        }
      }, 400);
    },
    [actor, toast],
  );

  const deleteTask = async (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setSelectedTask(null);
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    try {
      await actor?.deleteTask(id);
    } catch (err) {
      toast.error(toastMessage(err, "delete task"));
    }
  };

  const handleDrop = async (colId: string) => {
    if (!draggedTaskId) return;
    const updatedTask = tasks.find((t) => t.id === draggedTaskId);
    setTasks(
      tasks.map((t) => (t.id === draggedTaskId ? { ...t, status: colId } : t)),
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

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectColumn = (status: string) => {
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

  const bulkMove = async (status: string) => {
    const toUpdate = tasks.filter((t) => selectedIds.has(t.id));
    setTasks((prev) =>
      prev.map((t) => (selectedIds.has(t.id) ? { ...t, status } : t)),
    );
    setSelectedIds(new Set());
    setBulkDropdownOpen(false);
    for (const t of toUpdate) {
      try {
        await actor?.updateTask({ ...t, status });
      } catch (err) {
        toast.error(toastMessage(err, "move task"));
      }
    }
  };

  const bulkDelete = async () => {
    const idsToDelete = Array.from(selectedIds);
    setTasks((prev) => prev.filter((t) => !selectedIds.has(t.id)));
    if (selectedTask && selectedIds.has(selectedTask.id)) setSelectedTask(null);
    setSelectedIds(new Set());
    for (const id of idsToDelete) {
      try {
        await actor?.deleteTask(id);
      } catch (err) {
        toast.error(toastMessage(err, "delete task"));
      }
    }
  };

  useEffect(() => {
    if (!canEdit) return;
    function handler(e: KeyboardEvent) {
      if (isInputFocused()) return;
      if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        firstInputRef.current?.focus();
      } else if (e.key === "Escape") {
        setSelectedTask(null);
        setSelectedIds(new Set());
      }
    }
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [canEdit]);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (
        bulkDropdownRef.current &&
        !bulkDropdownRef.current.contains(e.target as Node)
      )
        setBulkDropdownOpen(false);
    }
    if (bulkDropdownOpen) document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [bulkDropdownOpen]);

  const setFiltersAndPersist = (
    updater: (prev: FilterState) => FilterState,
  ) => {
    setFilters((prev) => {
      const next = updater(prev);
      saveFiltersToStorage(next);
      return next;
    });
  };

  const assigneeOptions = [
    { value: "", label: "All Assignees" },
    { value: "__unassigned__", label: "Unassigned" },
    ...(memberNames.length > 0
      ? memberNames.map((m) => ({ value: m, label: m }))
      : [{ value: "You", label: "You" }]),
  ];
  const priorityOptions = [
    { value: "", label: "All Priorities" },
    { value: "high", label: "High" },
    { value: "medium", label: "Medium" },
    { value: "low", label: "Low" },
  ];
  const sortOptions = [
    { value: "", label: "Sort" },
    ...SORT_OPTIONS.map((o) => ({ value: o.value, label: o.label })),
  ];

  const filterActive = isFilterActive(filters);
  const hasSelection = selectedIds.size > 0;
  const panelVisible = selectedTask !== null;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Kanban + detail panel row */}
      <div className="flex flex-1 overflow-hidden">
        {/* Mobile: detail panel full-screen overlay */}
        {isMobile && panelVisible && selectedTask && (
          <div
            className="absolute inset-0 z-20 bg-background flex flex-col"
            style={{ opacity: 1, transition: "opacity 0.2s ease" }}
            data-ocid="tasks.detail.mobile_panel"
          >
            <div className="flex items-center gap-2 px-4 py-3.5 border-b border-border flex-shrink-0">
              <button
                type="button"
                onClick={() => setSelectedTask(null)}
                className="flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                data-ocid="tasks.detail.mobile_back.button"
              >
                <ChevronLeft size={16} />
                Back
              </button>
              <span className="font-semibold text-[13px] text-foreground flex-1 text-center">
                Task Details
              </span>
              {canEdit && (
                <button
                  type="button"
                  onClick={() => deleteTask(selectedTask.id)}
                  className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  data-ocid="tasks.detail.delete_button"
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <DetailFields
                selectedTask={selectedTask}
                canEdit={canEdit}
                updateTask={updateTask}
                memberNames={memberNames}
              />
              <SubtasksSection
                task={selectedTask}
                canEdit={canEdit}
                onUpdate={updateTask}
              />
              <LabelsSection
                task={selectedTask}
                canEdit={canEdit}
                onUpdate={updateTask}
                onLabelsChanged={() => {}}
              />
            </div>
            {canEdit && (
              <div className="p-4 border-t border-border flex-shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedTask(null)}
                  className="w-full h-9 text-[13px] font-medium text-primary-foreground bg-primary rounded-lg transition-colors duration-150 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  data-ocid="tasks.detail.save_button"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        )}

        <div className="flex-1 min-w-0 overflow-y-auto">
          <div className="px-4 md:px-6 py-4 md:py-6">
            {!canEdit && !isLoading && <ReadOnlyBanner />}

            {isLoading ? (
              <KanbanSkeleton />
            ) : (
              <>
                {/* Filter + Sort bar — horizontal scroll on mobile */}
                <div
                  className="flex items-center gap-2 mb-4 overflow-x-auto pb-1"
                  style={{ scrollbarWidth: "none" }}
                  data-ocid="tasks.filter.panel"
                >
                  <FilterDropdown
                    label="Assignee"
                    value={filters.assignee}
                    options={assigneeOptions}
                    onSelect={(v) =>
                      setFiltersAndPersist((prev) => ({
                        ...prev,
                        assignee: v,
                      }))
                    }
                    active={!!filters.assignee}
                  />
                  <FilterDropdown
                    label="Priority"
                    value={filters.priority}
                    options={priorityOptions}
                    onSelect={(v) =>
                      setFiltersAndPersist((prev) => ({
                        ...prev,
                        priority: v,
                      }))
                    }
                    active={!!filters.priority}
                  />
                  {/* Sort dropdown */}
                  <div
                    className="relative ml-auto flex-shrink-0"
                    data-ocid="tasks.sort.dropdown"
                  >
                    <FilterDropdown
                      label="Sort"
                      value={sortBy}
                      options={sortOptions}
                      onSelect={(v) => {
                        if (v) handleSortChange(v as SortBy);
                      }}
                      active={sortBy !== "created"}
                    />
                  </div>
                  {allLabels.length > 0 && (
                    <div className="flex gap-1.5 flex-shrink-0">
                      {allLabels.map((label) => (
                        <button
                          key={label}
                          type="button"
                          onClick={() =>
                            setFiltersAndPersist((prev) => ({
                              ...prev,
                              labels: prev.labels.includes(label)
                                ? prev.labels.filter((l) => l !== label)
                                : [...prev.labels, label],
                            }))
                          }
                          className={cn(
                            "h-7 px-2.5 rounded-full border text-[11px] font-medium transition-colors duration-150 flex-shrink-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                            filters.labels.includes(label)
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border text-muted-foreground hover:bg-muted",
                          )}
                          data-ocid="tasks.label.toggle"
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  )}
                  {filterActive && (
                    <button
                      type="button"
                      onClick={() => {
                        setFilters(EMPTY_FILTER);
                        saveFiltersToStorage(EMPTY_FILTER);
                      }}
                      className="h-7 px-2.5 rounded-md text-[11px] font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 border border-border transition-colors duration-150 flex-shrink-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                      data-ocid="tasks.filter.clear_button"
                    >
                      Clear filters
                    </button>
                  )}
                </div>

                {/* Mobile: column picker dots */}
                {isMobile && (
                  <div className="flex items-center justify-between mb-3">
                    <button
                      type="button"
                      onClick={() => setMobileColIdx((i) => Math.max(0, i - 1))}
                      disabled={mobileColIdx === 0}
                      className="w-8 h-8 flex items-center justify-center rounded-lg disabled:opacity-30 text-muted-foreground hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                      aria-label="Previous column"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <div className="flex items-center gap-2">
                      {COLUMNS.map((col, idx) => (
                        <button
                          key={col.id}
                          type="button"
                          onClick={() => setMobileColIdx(idx)}
                          className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                          style={{
                            background:
                              mobileColIdx === idx
                                ? `${col.color}18`
                                : "transparent",
                            color:
                              mobileColIdx === idx
                                ? col.color
                                : MUTED_TEXT_COLOR,
                            border: `1px solid ${mobileColIdx === idx ? col.color : MUTED_COLOR}`,
                          }}
                        >
                          <span style={{ color: col.color }}>{col.icon}</span>
                          {col.label}
                          <span className="ml-0.5 text-[10px]">
                            ({getFilteredAndSortedTasks(col.id).length})
                          </span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileColIdx((i) =>
                          Math.min(COLUMNS.length - 1, i + 1),
                        )
                      }
                      disabled={mobileColIdx === COLUMNS.length - 1}
                      className="w-8 h-8 flex items-center justify-center rounded-lg disabled:opacity-30 text-muted-foreground hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                      aria-label="Next column"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}

                {/* Kanban columns */}
                <div
                  className={cn(
                    isMobile
                      ? "flex flex-col gap-4"
                      : "grid grid-cols-3 gap-4 w-full",
                  )}
                >
                  {COLUMNS.map((col, colArrayIdx) => {
                    if (isMobile && colArrayIdx !== mobileColIdx) return null;
                    const colTasks = getFilteredAndSortedTasks(col.id);
                    const allColSelected =
                      colTasks.length > 0 &&
                      colTasks.every((t) => selectedIds.has(t.id));
                    return (
                      <section
                        key={col.id}
                        className="flex flex-col rounded-xl border"
                        aria-label={`${col.label} column`}
                        style={{
                          borderColor:
                            dragOverCol === col.id ? col.color : undefined,
                          background:
                            dragOverCol === col.id
                              ? `${col.color}08`
                              : undefined,
                          transition:
                            "border-color 150ms ease, background-color 150ms ease",
                        }}
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragOverCol(col.id);
                        }}
                        onDragLeave={() => setDragOverCol(null)}
                        onDrop={() => handleDrop(col.id)}
                        data-ocid={`tasks.${col.id}.table`}
                      >
                        {/* Column header */}
                        <div className="flex items-center gap-2 px-3 py-2.5 border-b border-border">
                          {canEdit && (
                            <button
                              type="button"
                              onClick={() => toggleSelectColumn(col.id)}
                              className="w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                              aria-label={`${allColSelected ? "Deselect" : "Select"} all ${col.label} tasks`}
                              aria-checked={allColSelected}
                              style={{
                                background: allColSelected
                                  ? col.color
                                  : undefined,
                                borderColor: allColSelected
                                  ? col.color
                                  : undefined,
                              }}
                              data-ocid={`tasks.${col.id}.select_all.checkbox`}
                            >
                              {allColSelected && (
                                <svg
                                  width="8"
                                  height="8"
                                  viewBox="0 0 8 8"
                                  fill="none"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M1.5 4L3 5.5L6.5 2"
                                    stroke="white"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              )}
                            </button>
                          )}
                          <span style={{ color: col.color }}>{col.icon}</span>
                          <span className="text-sm font-semibold text-foreground flex-1">
                            {col.label}
                          </span>
                          <span
                            className="text-[11px] font-semibold px-1.5 py-0.5 rounded-full"
                            style={{
                              background: `${col.color}18`,
                              color: col.color,
                            }}
                          >
                            {colTasks.length}
                          </span>
                        </div>

                        {/* Cards */}
                        <div className="flex-1 overflow-y-auto p-2 space-y-2 min-h-[80px]">
                          {colTasks.length === 0 && (
                            <p className="text-[11px] text-muted-foreground text-center py-4 select-none">
                              No tasks yet
                            </p>
                          )}
                          {colTasks
                            .slice(0, colPageSize[col.id] ?? 25)
                            .map((task, taskIdx) => {
                              const pm =
                                PRIORITY_META[task.priority] ??
                                PRIORITY_META.medium;
                              const subtaskTotal = task.subtasks?.length ?? 0;
                              const subtaskDone =
                                task.subtasks?.filter((s) => s.done).length ??
                                0;
                              const overdue = isOverdue(task);
                              return (
                                <div
                                  key={task.id}
                                  draggable={canEdit && !isMobile}
                                  onDragStart={() =>
                                    canEdit &&
                                    !isMobile &&
                                    setDraggedTaskId(task.id)
                                  }
                                  className="flex gap-2 px-3 py-2.5 bg-card rounded-lg border border-border cursor-pointer hover:shadow-sm group/card"
                                  style={{
                                    borderColor:
                                      selectedTask?.id === task.id
                                        ? col.color
                                        : selectedIds.has(task.id)
                                          ? SELECTION_BORDER_COLOR
                                          : overdue
                                            ? OVERDUE_BORDER_COLOR
                                            : undefined,
                                    opacity:
                                      draggedTaskId === task.id ? 0.5 : 1,
                                    transition:
                                      "border-color 150ms ease, opacity 150ms ease",
                                  }}
                                  data-ocid={`tasks.${col.id}.item.${taskIdx + 1}`}
                                >
                                  {canEdit && !isMobile && (
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleSelect(task.id);
                                      }}
                                      className="flex-shrink-0 w-4 h-4 rounded border flex items-center justify-center mt-0.5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                                      style={{
                                        background: selectedIds.has(task.id)
                                          ? SELECTION_FILL_COLOR
                                          : undefined,
                                        borderColor: selectedIds.has(task.id)
                                          ? SELECTION_FILL_COLOR
                                          : undefined,
                                      }}
                                      data-ocid={`tasks.${col.id}.checkbox.${taskIdx + 1}`}
                                    >
                                      {selectedIds.has(task.id) && (
                                        <svg
                                          width="8"
                                          height="8"
                                          viewBox="0 0 8 8"
                                          fill="none"
                                          aria-hidden="true"
                                        >
                                          <path
                                            d="M1.5 4L3 5.5L6.5 2"
                                            stroke="white"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                          />
                                        </svg>
                                      )}
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    ref={(el) => {
                                      if (selectedTask?.id === task.id) {
                                        lastFocusedCardRef.current = el;
                                      }
                                    }}
                                    onClick={(e) => {
                                      lastFocusedCardRef.current =
                                        e.currentTarget;
                                      setSelectedTask(task);
                                      // Move focus to detail panel after paint
                                      setTimeout(() => {
                                        detailPanelRef.current?.focus();
                                      }, 50);
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        lastFocusedCardRef.current =
                                          e.currentTarget;
                                        setSelectedTask(task);
                                        setTimeout(() => {
                                          detailPanelRef.current?.focus();
                                        }, 50);
                                      }
                                    }}
                                    aria-expanded={selectedTask?.id === task.id}
                                    aria-label={`Open details for ${task.title}`}
                                    className="flex-1 min-w-0 text-left focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 rounded"
                                  >
                                    <div className="text-sm font-medium text-foreground leading-snug mb-2">
                                      {task.title}
                                    </div>
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <span
                                        className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                                        style={{
                                          background: pm.bg,
                                          color: pm.text,
                                        }}
                                      >
                                        {pm.label}
                                      </span>
                                      {overdue && (
                                        <span className="flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-destructive/10 text-destructive">
                                          <AlertCircle size={8} />
                                          Overdue
                                        </span>
                                      )}
                                      {task.assignee && (
                                        <span className="text-[10px] text-muted-foreground">
                                          {task.assignee}
                                        </span>
                                      )}
                                      {task.dueDate && !overdue && (
                                        <span className="text-[10px] text-muted-foreground ml-auto">
                                          {task.dueDate}
                                        </span>
                                      )}
                                    </div>
                                    {task.labels && task.labels.length > 0 && (
                                      <div className="flex flex-wrap gap-1 mt-2">
                                        {task.labels.map((label) => (
                                          <span
                                            key={label}
                                            className="text-[9px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground font-medium"
                                          >
                                            {label}
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                    {subtaskTotal > 0 && (
                                      <div className="flex items-center gap-1.5 mt-2">
                                        <div className="flex-1 h-1 rounded-full bg-muted overflow-hidden">
                                          <div
                                            className="h-full rounded-full"
                                            style={{
                                              width: `${(subtaskDone / subtaskTotal) * 100}%`,
                                              background:
                                                subtaskDone === subtaskTotal
                                                  ? SUBTASK_DONE_COLOR
                                                  : SUBTASK_IN_PROGRESS_COLOR,
                                              transition: "width 200ms ease",
                                            }}
                                          />
                                        </div>
                                        <span className="text-[9px] text-muted-foreground font-medium">
                                          {subtaskDone}/{subtaskTotal}
                                        </span>
                                      </div>
                                    )}
                                  </button>
                                </div>
                              );
                            })}
                          {/* Load more button */}
                          {colTasks.length > (colPageSize[col.id] ?? 25) && (
                            <button
                              type="button"
                              onClick={() =>
                                setColPageSize((prev) => ({
                                  ...prev,
                                  [col.id]: (prev[col.id] ?? 25) + 25,
                                }))
                              }
                              className="w-full h-8 text-[12px] font-medium text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                              aria-label={`Load more ${col.label} tasks`}
                              data-ocid={`tasks.${col.id}.load_more`}
                            >
                              Load 25 more (
                              {colTasks.length - (colPageSize[col.id] ?? 25)}{" "}
                              remaining)
                            </button>
                          )}
                        </div>

                        {canEdit && (
                          <div className="p-3 border-t border-border">
                            <div className="flex items-center gap-2">
                              <input
                                ref={
                                  col.id === "todo" ? firstInputRef : undefined
                                }
                                value={newTaskInput[col.id] ?? ""}
                                onChange={(e) =>
                                  setNewTaskInput((prev) => ({
                                    ...prev,
                                    [col.id]: e.target.value,
                                  }))
                                }
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") addTask(col.id);
                                }}
                                placeholder="Add a task..."
                                aria-label={`Add task to ${col.label}`}
                                className="flex-1 h-8 px-2.5 rounded-lg border border-input text-[12px] outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 bg-background text-foreground transition-colors duration-150"
                                data-ocid={`tasks.${col.id}.input`}
                              />
                              <button
                                type="button"
                                onClick={() => addTask(col.id)}
                                className="w-8 h-8 rounded-lg border border-input flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                                aria-label={`Add task to ${col.label}`}
                                data-ocid={`tasks.${col.id}.add_button`}
                              >
                                <Plus size={13} />
                              </button>
                            </div>
                          </div>
                        )}
                      </section>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Desktop Task detail panel — FIXED WIDTH 320px always reserved */}
        {!isMobile && (
          <div
            ref={detailPanelRef}
            className="flex-shrink-0 border-l border-border flex flex-col bg-card focus-visible:outline-none"
            tabIndex={-1}
            style={{
              width: "320px",
              opacity: panelVisible ? 1 : 0,
              pointerEvents: panelVisible ? "auto" : "none",
              visibility: panelVisible ? "visible" : "hidden",
              transition: "opacity 0.2s ease",
            }}
            data-ocid="tasks.detail.panel"
          >
            {selectedTask && (
              <>
                <div className="flex items-center justify-between px-4 py-3.5 border-b border-border flex-shrink-0">
                  <span className="font-semibold text-[13px] text-foreground">
                    Task Details
                  </span>
                  <div className="flex items-center gap-1">
                    {canEdit && (
                      <button
                        type="button"
                        onClick={() => deleteTask(selectedTask.id)}
                        className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                        aria-label="Delete task"
                        data-ocid="tasks.detail.delete_button"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedTask(null);
                        // Return focus to the card that opened this panel
                        setTimeout(
                          () => lastFocusedCardRef.current?.focus(),
                          50,
                        );
                      }}
                      className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      aria-label="Close task details"
                      data-ocid="tasks.detail.close_button"
                    >
                      <X size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  <DetailFields
                    selectedTask={selectedTask}
                    canEdit={canEdit}
                    updateTask={updateTask}
                    memberNames={memberNames}
                  />
                  <SubtasksSection
                    task={selectedTask}
                    canEdit={canEdit}
                    onUpdate={updateTask}
                  />
                  <LabelsSection
                    task={selectedTask}
                    canEdit={canEdit}
                    onUpdate={updateTask}
                    onLabelsChanged={() => {}}
                  />
                </div>

                {canEdit && (
                  <div className="p-4 border-t border-border flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedTask(null)}
                      className="w-full h-9 text-[13px] font-medium text-primary-foreground bg-primary rounded-lg transition-colors duration-150 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      data-ocid="tasks.detail.save_button"
                    >
                      Done
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Bulk action bar */}
        <div
          className="fixed bottom-0 left-0 right-0 z-[60] flex items-center justify-center pb-4 pointer-events-none"
          style={{
            opacity: hasSelection ? 1 : 0,
            visibility: hasSelection ? "visible" : "hidden",
            transition: "opacity 0.2s ease",
          }}
        >
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border border-border bg-card pointer-events-auto"
            data-ocid="tasks.bulk.panel"
          >
            <span className="text-[13px] font-semibold text-foreground">
              {selectedIds.size} selected
            </span>
            <div className="w-px h-4 bg-border" />
            <div ref={bulkDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setBulkDropdownOpen((v) => !v)}
                className="flex items-center gap-1.5 h-8 px-3 rounded-lg border border-border text-[12px] font-medium text-foreground hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                data-ocid="tasks.bulk.select"
              >
                Move to <ChevronDown size={11} className="opacity-50" />
              </button>
              <div
                className="absolute bottom-full left-0 mb-1 z-10 bg-card border border-border rounded-lg shadow-md min-w-[140px] py-1"
                style={{
                  opacity: bulkDropdownOpen ? 1 : 0,
                  pointerEvents: bulkDropdownOpen ? "auto" : "none",
                  visibility: bulkDropdownOpen ? "visible" : "hidden",
                  transition: "opacity 0.15s ease",
                }}
                data-ocid="tasks.bulk.dropdown_menu"
              >
                {COLUMNS.map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => bulkMove(col.id)}
                    className="w-full text-left px-3 py-1.5 text-[12px] text-foreground hover:bg-muted transition-colors duration-150"
                  >
                    {col.label}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={bulkDelete}
              className="flex items-center gap-1.5 h-8 px-3 rounded-lg text-[12px] font-medium text-destructive hover:bg-destructive/10 transition-colors duration-150 border border-destructive/30 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
              data-ocid="tasks.bulk.delete_button"
            >
              <Trash2 size={12} /> Delete
            </button>
            <div className="w-px h-4 bg-border" />
            <button
              type="button"
              onClick={() => setSelectedIds(new Set())}
              className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
              data-ocid="tasks.bulk.close_button"
            >
              <X size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DetailFields — shared between desktop and mobile panels ─────────────────

function DetailFields({
  selectedTask,
  canEdit,
  updateTask,
  memberNames,
}: {
  selectedTask: Task;
  canEdit: boolean;
  updateTask: (t: Task) => void;
  memberNames: string[];
}) {
  const pm = PRIORITY_META[selectedTask.priority] ?? PRIORITY_META.medium;
  const overdue = isOverdue(selectedTask);
  const inputCls =
    "w-full h-9 px-3 rounded-lg border border-input text-[13px] outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 bg-background text-foreground transition-colors duration-150";
  const labelCls =
    "text-[11px] text-muted-foreground uppercase tracking-wide font-medium mb-1.5 block";

  const assigneeList = memberNames.length > 0 ? memberNames : ["You"];

  return (
    <>
      {overdue && (
        <div className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-destructive/8 border border-destructive/20 text-[12px] text-destructive font-medium">
          <AlertCircle size={12} />
          This task is overdue
        </div>
      )}
      <div>
        <span className={labelCls}>Title</span>
        {canEdit ? (
          <input
            value={selectedTask.title}
            onChange={(e) =>
              updateTask({ ...selectedTask, title: e.target.value })
            }
            className={cn(inputCls, "font-medium")}
            data-ocid="tasks.detail.title.input"
          />
        ) : (
          <div className="text-[13px] font-medium text-foreground">
            {selectedTask.title}
          </div>
        )}
      </div>
      <div>
        <span className={labelCls}>Description</span>
        {canEdit ? (
          <textarea
            value={selectedTask.description ?? ""}
            onChange={(e) =>
              updateTask({ ...selectedTask, description: e.target.value })
            }
            placeholder="Add a description..."
            rows={3}
            className="w-full px-3 py-2 rounded-lg border border-input text-[13px] outline-none focus:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 bg-background text-foreground resize-none transition-colors duration-150"
            data-ocid="tasks.detail.description.textarea"
          />
        ) : (
          <div className="text-[13px] text-muted-foreground">
            {selectedTask.description || (
              <span className="text-muted-foreground italic">
                No description
              </span>
            )}
          </div>
        )}
      </div>
      <div>
        <span className={labelCls}>Status</span>
        {canEdit ? (
          <select
            value={selectedTask.status}
            onChange={(e) =>
              updateTask({ ...selectedTask, status: e.target.value })
            }
            className={cn(inputCls, "cursor-pointer")}
            data-ocid="tasks.detail.status.select"
          >
            <option value="todo">To Do</option>
            <option value="inProgress">In Progress</option>
            <option value="done">Done</option>
          </select>
        ) : (
          <div className="text-[13px] text-foreground capitalize">
            {selectedTask.status}
          </div>
        )}
      </div>
      <div>
        <span className={labelCls}>Priority</span>
        {canEdit ? (
          <select
            value={selectedTask.priority}
            onChange={(e) =>
              updateTask({ ...selectedTask, priority: e.target.value })
            }
            className={cn(inputCls, "cursor-pointer")}
            data-ocid="tasks.detail.priority.select"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        ) : (
          <div
            className="inline-flex text-[12px] font-semibold px-2 py-0.5 rounded"
            style={{ background: pm.bg, color: pm.text }}
          >
            {pm.label}
          </div>
        )}
      </div>
      <div>
        <span className={labelCls}>Assignee</span>
        {canEdit ? (
          <select
            value={selectedTask.assignee ?? ""}
            onChange={(e) =>
              updateTask({ ...selectedTask, assignee: e.target.value })
            }
            className={cn(inputCls, "cursor-pointer")}
            data-ocid="tasks.detail.assignee.select"
          >
            <option value="">Unassigned</option>
            {assigneeList.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        ) : (
          <div className="text-[13px] text-foreground">
            {selectedTask.assignee || (
              <span className="text-muted-foreground italic">Unassigned</span>
            )}
          </div>
        )}
      </div>
      <div>
        <span className={labelCls}>Due Date</span>
        {canEdit ? (
          <input
            type="date"
            value={formatDateValue(selectedTask.dueDate)}
            onChange={(e) => {
              const val = e.target.value;
              updateTask({
                ...selectedTask,
                dueDate: val ? formatDateLabel(val) : "",
              });
            }}
            className={inputCls}
            data-ocid="tasks.detail.due_date.input"
          />
        ) : (
          <div className="text-[13px] text-foreground">
            {selectedTask.dueDate || (
              <span className="text-muted-foreground italic">No due date</span>
            )}
          </div>
        )}
      </div>
    </>
  );
}

export default memo(TasksPage);
