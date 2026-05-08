import { Button } from "@/components/ui/button";
import { ArrowLeft, Grid3x3, Minus, Plus, Table2, Trash2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Sheet } from "../backend.d";
import { EmptyState } from "../components/EmptyState";
import FilterTabs from "../components/FilterTabs";
import { SaveIndicator } from "../components/SaveIndicator";
import { useToast } from "../components/Toast";
import { ReadOnlyBanner, useEffectiveRole } from "../context/RoleContext";
import { useWorkspace } from "../context/WorkspaceContext";
import { useBackend } from "../hooks/useBackend";
import { APP_COLORS } from "../utils/appColors";
import { toastMessage } from "../utils/errorHelpers";

// ─── Types ─────────────────────────────────────────────────────────────────────

type SheetMeta = Sheet & {
  tags: string[];
  updatedAtISO: string;
  rows: string[][];
};

type SheetData = string[][];

// ─── Seed data ─────────────────────────────────────────────────────────────────

const SAMPLE_INITIAL_DATA: Record<string, SheetData> = {
  "Q2 Budget Tracker": [
    ["Category", "Jan", "Feb", "Mar", "Apr", "Total"],
    ["Engineering", "42000", "42000", "45000", "45000", "=SUM(B2:E2)"],
    ["Design", "18000", "18000", "20000", "20000", "=SUM(B3:E3)"],
    ["Marketing", "12000", "15000", "15000", "18000", "=SUM(B4:E4)"],
    ["Infrastructure", "4200", "4200", "4800", "5100", "=SUM(B5:E5)"],
    ["Travel & Expenses", "2100", "1800", "3200", "2700", "=SUM(B6:E6)"],
    [
      "Total",
      "=SUM(B2:B6)",
      "=SUM(C2:C6)",
      "=SUM(D2:D6)",
      "=SUM(E2:E6)",
      "=SUM(F2:F6)",
    ],
  ],
  "Team Capacity Planning": [
    ["Name", "Role", "Week 1", "Week 2", "Week 3", "Avg Hours"],
    ["Alex Chen", "Engineering Lead", "40", "40", "32", "=AVG(C2:E2)"],
    ["Jordan Lee", "Backend Engineer", "40", "36", "40", "=AVG(C3:E3)"],
    ["Maya Patel", "Product Designer", "32", "40", "40", "=AVG(C4:E4)"],
    ["Sam Rivera", "Frontend Engineer", "40", "40", "24", "=AVG(C5:E5)"],
  ],
  "Product Metrics Dashboard": [
    ["Metric", "Current", "Target", "Count", "Status"],
    ["Monthly Active Users", "4820", "5000", "1", "On Track"],
    ["Avg Session Duration", "8", "10", "1", "Behind"],
    ["Feature Adoption Rate", "61", "70", "1", "Behind"],
    ["NPS Score", "47", "50", "1", "On Track"],
    ["Churn Rate", "2.1", "2.0", "1", "Watch"],
    ["Total", "=SUM(B2:B6)", "=SUM(C2:C6)", "=COUNT(D2:D6)", "Summary"],
  ],
};

const SEED_SHEETS: SheetMeta[] = [
  {
    id: "sh-1",
    projectId: "",
    title: "Q2 Budget Tracker",
    rows: SAMPLE_INITIAL_DATA["Q2 Budget Tracker"] ?? [],
    updatedAt: "Yesterday",
    updatedAtISO: "2026-04-04T16:00:00Z",
    tags: ["finance", "q2"],
  },
  {
    id: "sh-2",
    projectId: "",
    title: "Team Capacity Planning",
    rows: SAMPLE_INITIAL_DATA["Team Capacity Planning"] ?? [],
    updatedAt: "3 days ago",
    updatedAtISO: "2026-04-02T10:00:00Z",
    tags: ["hr", "planning"],
  },
  {
    id: "sh-3",
    projectId: "",
    title: "Product Metrics Dashboard",
    rows: SAMPLE_INITIAL_DATA["Product Metrics Dashboard"] ?? [],
    updatedAt: "1 week ago",
    updatedAtISO: "2026-03-29T09:00:00Z",
    tags: ["metrics", "product"],
  },
];

function getInitialData(title: string): SheetData {
  return (
    SAMPLE_INITIAL_DATA[title] ??
    Array.from({ length: 6 }, () => Array.from({ length: 5 }, () => ""))
  );
}

// ─── Formula Engine ────────────────────────────────────────────────────────────

function colLetterToIndex(col: string): number {
  const upper = col.toUpperCase();
  let result = 0;
  for (let i = 0; i < upper.length; i++) {
    result = result * 26 + (upper.charCodeAt(i) - 64);
  }
  return result - 1;
}

function parseCellRef(ref: string): [number, number] | null {
  const m = ref.match(/^([A-Za-z]+)(\d+)$/);
  if (!m) return null;
  const col = colLetterToIndex(m[1]);
  const row = Number.parseInt(m[2], 10) - 1;
  return [row, col];
}

function getCellNum(
  ref: string,
  grid: SheetData,
  evaluating: Set<string> = new Set(),
): number {
  const pos = parseCellRef(ref);
  if (!pos) return Number.NaN;
  const [r, c] = pos;
  const cellKey = `${r}:${c}`;
  if (evaluating.has(cellKey)) return 0;
  const val = grid[r]?.[c] ?? "";
  if (val.startsWith("=")) {
    const nextEvaluating = new Set(evaluating);
    nextEvaluating.add(cellKey);
    const evaled = evaluateFormula(val, grid, nextEvaluating);
    return Number.parseFloat(evaled);
  }
  return Number.parseFloat(val.replace(/[,$]/g, ""));
}

function expandRange(
  range: string,
  grid: SheetData,
  evaluating: Set<string>,
): number[] {
  const parts = range.split(":");
  if (parts.length !== 2) return [];
  const start = parseCellRef(parts[0].trim());
  const end = parseCellRef(parts[1].trim());
  if (!start || !end) return [];
  const [startRow, startCol] = start;
  const [endRow, endCol] = end;
  const values: number[] = [];
  for (let r = startRow; r <= endRow; r++) {
    for (let c = startCol; c <= endCol; c++) {
      const val = grid[r]?.[c] ?? "";
      if (val.startsWith("=")) {
        const cellKey = `${r}:${c}`;
        if (!evaluating.has(cellKey)) {
          const nextEval = new Set(evaluating);
          nextEval.add(cellKey);
          const evaled = evaluateFormula(val, grid, nextEval);
          values.push(Number.parseFloat(evaled));
        }
      } else {
        const n = Number.parseFloat(val.replace(/[,$]/g, ""));
        if (!Number.isNaN(n)) values.push(n);
      }
    }
  }
  return values;
}

export function evaluateFormula(
  formula: string,
  grid: SheetData,
  evaluating: Set<string> = new Set(),
): string {
  if (!formula.startsWith("=")) return formula;
  const expr = formula.slice(1).trim();
  try {
    const funcMatch = expr.match(/^([A-Z]+)\((.*)\)$/i);
    if (funcMatch) {
      const func = funcMatch[1].toUpperCase();
      const args = funcMatch[2].trim();
      const rangeMatch = args.match(/^([A-Za-z]+\d+):([A-Za-z]+\d+)$/);
      if (rangeMatch) {
        const nums = expandRange(args, grid, evaluating);
        if (nums.length === 0) return "0";
        switch (func) {
          case "SUM":
            return formatNum(nums.reduce((a, b) => a + b, 0));
          case "AVG":
            return formatNum(nums.reduce((a, b) => a + b, 0) / nums.length);
          case "MIN":
            return formatNum(Math.min(...nums));
          case "MAX":
            return formatNum(Math.max(...nums));
          case "COUNT":
            return String(nums.length);
          default:
            return "#ERR";
        }
      }
      const cellArgs = args.split(",").map((a) => a.trim());
      const numsB: number[] = [];
      for (const a of cellArgs) {
        if (/^[A-Za-z]+\d+$/.test(a)) {
          const n = getCellNum(a, grid, evaluating);
          if (!Number.isNaN(n)) numsB.push(n);
        } else {
          const n = Number.parseFloat(a);
          if (!Number.isNaN(n)) numsB.push(n);
        }
      }
      if (numsB.length === 0) return "0";
      switch (func) {
        case "SUM":
          return formatNum(numsB.reduce((a, b) => a + b, 0));
        case "AVG":
          return formatNum(numsB.reduce((a, b) => a + b, 0) / numsB.length);
        case "MIN":
          return formatNum(Math.min(...numsB));
        case "MAX":
          return formatNum(Math.max(...numsB));
        case "COUNT":
          return String(numsB.length);
        default:
          return "#ERR";
      }
    }
    if (/^[A-Za-z]+\d+$/.test(expr)) {
      const n = getCellNum(expr, grid, evaluating);
      return Number.isNaN(n) ? "#ERR" : formatNum(n);
    }
    return "#ERR";
  } catch {
    return "#ERR";
  }
}

function formatNum(n: number): string {
  if (Number.isNaN(n) || !Number.isFinite(n)) return "#ERR";
  return Number.isInteger(n) ? String(n) : n.toFixed(2);
}

function colIdxToLetter(idx: number): string {
  let result = "";
  let n = idx + 1;
  while (n > 0) {
    const rem = (n - 1) % 26;
    result = String.fromCharCode(65 + rem) + result;
    n = Math.floor((n - 1) / 26);
  }
  return result;
}

// ─── Skeleton ──────────────────────────────────────────────────────────────────

function SheetsSkeleton() {
  return (
    <div className="flex flex-col">
      {["sk1", "sk2", "sk3"].map((k) => (
        <div
          key={k}
          className="flex items-center gap-3 px-4 py-3 border-b border-border"
        >
          <div className="w-7 h-7 rounded bg-muted animate-pulse shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="h-3 w-40 rounded bg-muted animate-pulse mb-1.5" />
            <div className="h-2.5 w-24 rounded bg-muted animate-pulse opacity-60" />
          </div>
          <div className="h-2.5 w-16 rounded bg-muted animate-pulse" />
        </div>
      ))}
    </div>
  );
}

// ─── Grid Cell ─────────────────────────────────────────────────────────────────

type GridCellProps = {
  rawValue: string;
  displayValue: string;
  rIdx: number;
  cIdx: number;
  isEditing: boolean;
  isSelected: boolean;
  cellDraft: string;
  canEdit: boolean;
  isFormula: boolean;
  onStartEdit: (r: number, c: number) => void;
  onCellChange: (v: string) => void;
  onCellBlur: (r: number, c: number) => void;
  onCellKeyDown: (e: React.KeyboardEvent, r: number, c: number) => void;
};

function GridCell({
  displayValue,
  rIdx,
  cIdx,
  isEditing,
  isSelected,
  cellDraft,
  canEdit,
  isFormula,
  onStartEdit,
  onCellChange,
  onCellBlur,
  onCellKeyDown,
}: GridCellProps) {
  const isHeader = rIdx === 0;
  let tdClass = "h-8 min-w-[80px] border border-border text-sm px-1.5 relative";
  if (isHeader) {
    tdClass +=
      " bg-muted/50 font-medium text-muted-foreground text-center sticky top-0 z-10";
  } else if (isEditing) {
    tdClass += " bg-card";
  } else if (isFormula) {
    // formula green tint using bg-green-50
    tdClass += " bg-green-50 dark:bg-green-950/20";
  } else {
    tdClass += " bg-card";
  }
  // Active (selected) cell: clear primary-color border
  if (isSelected && !isEditing) tdClass += " ring-2 ring-primary ring-inset";

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: keyboard nav handled by inner input
    <td
      onClick={() => !isEditing && onStartEdit(rIdx, cIdx)}
      className={tdClass}
      style={{ cursor: canEdit ? "cell" : "default", maxWidth: "180px" }}
    >
      {isEditing ? (
        <input
          value={cellDraft}
          onChange={(e) => onCellChange(e.target.value)}
          onBlur={() => onCellBlur(rIdx, cIdx)}
          onKeyDown={(e) => onCellKeyDown(e, rIdx, cIdx)}
          className="absolute inset-0 w-full h-full px-1.5 text-sm outline-none bg-card text-foreground font-mono focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          style={{ fontWeight: isHeader ? 600 : 400 }}
          // biome-ignore lint/a11y/noAutofocus: intentional for cell editing UX
          autoFocus
          data-ocid="sheets.cell.input"
        />
      ) : (
        <div
          className={`truncate w-full h-full flex items-center ${isHeader ? "justify-center" : "justify-end"}`}
          style={{
            fontWeight: isHeader ? 600 : 400,
            color: isFormula && !isHeader ? APP_COLORS.sheets : undefined,
          }}
        >
          {displayValue}
        </div>
      )}
    </td>
  );
}

// ─── Filter helper ─────────────────────────────────────────────────────────────

function filterSheets(
  sheets: SheetMeta[],
  filter: string,
  search: string,
): SheetMeta[] {
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  let filtered = sheets;
  switch (filter) {
    case "Recent":
      filtered = sheets.filter((s) => new Date(s.updatedAtISO) >= sevenDaysAgo);
      break;
    case "Shared":
      filtered = sheets.filter((s) => s.projectId !== "");
      break;
    default:
      break;
  }
  if (search.trim()) {
    const q = search.trim().toLowerCase();
    filtered = filtered.filter((s) => s.title.toLowerCase().includes(q));
  }
  return filtered;
}

// ─── Main Component ────────────────────────────────────────────────────────────

export default function SheetsPage() {
  const { canEdit } = useEffectiveRole();
  const { backend: actor, isFetching } = useBackend();
  const { activeProjectId } = useWorkspace();
  const toast = useToast();

  const [filter, setFilter] = useState("All");
  const filters = ["All", "Recent", "Shared"];

  const [sheets, setSheets] = useState<SheetMeta[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [openSheet, setOpenSheet] = useState<SheetMeta | null>(null);
  const [sheetTitle, setSheetTitle] = useState("");
  const [gridData, setGridData] = useState<SheetData>([]);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">(
    "idle",
  );

  const [editingCell, setEditingCell] = useState<{
    row: number;
    col: number;
  } | null>(null);
  const [cellDraft, setCellDraft] = useState("");
  const [selectedCell, setSelectedCell] = useState<{
    row: number;
    col: number;
  } | null>(null);

  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openSheetRef = useRef<SheetMeta | null>(null);
  const sheetTitleRef = useRef(sheetTitle);

  // Keep refs in sync for use inside setGridData callback
  useEffect(() => {
    openSheetRef.current = openSheet;
  }, [openSheet]);
  useEffect(() => {
    sheetTitleRef.current = sheetTitle;
  }, [sheetTitle]);

  // ── Load sheets ───────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const result = await actor!.getSheets();
        if (!cancelled) {
          const enriched: SheetMeta[] = result.map((s) => ({
            ...s,
            tags: (s as unknown as SheetMeta).tags ?? [],
            updatedAtISO: s.updatedAt,
          }));
          setSheets(enriched.length > 0 ? enriched : SEED_SHEETS);
          setIsLoading(false);
        }
      } catch (err) {
        toast.error(toastMessage(err, "load spreadsheets"), {
          category: "polling-sheets",
        });
        if (!cancelled) {
          setSheets(SEED_SHEETS);
          setIsLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, toast]);

  // ── Auto-save ─────────────────────────────────────────────────────────────────
  const triggerSave = useCallback(
    (
      sheetId: string,
      title: string,
      data: SheetData,
      projectId: string,
      immediate = false,
    ) => {
      if (!actor || !canEdit) return;
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      setSaveStatus("saving");
      const delay = immediate ? 0 : 500;
      saveTimerRef.current = setTimeout(async () => {
        try {
          const now = new Date().toISOString();
          await actor.updateSheet({
            id: sheetId,
            projectId,
            title,
            rows: data,
            updatedAt: now,
          });
          setSheets((prev) =>
            prev.map((s) =>
              s.id === sheetId ? { ...s, rows: data, updatedAt: now } : s,
            ),
          );
          setSaveStatus("saved");
          setTimeout(() => setSaveStatus("idle"), 2000);
        } catch (saveErr) {
          setSaveStatus("idle");
          toast.error(toastMessage(saveErr, "save spreadsheet"));
        }
      }, delay);
    },
    [actor, canEdit, toast],
  );

  // ── Open / close sheet ────────────────────────────────────────────────────────
  const openSheetHandler = (sheet: SheetMeta) => {
    setOpenSheet(sheet);
    setSheetTitle(sheet.title);
    const savedRows =
      sheet.rows && sheet.rows.length > 0
        ? sheet.rows
        : getInitialData(sheet.title);
    setGridData(savedRows.map((row) => [...row]));
    setEditingCell(null);
    setSelectedCell(null);
    setSaveStatus("idle");
  };

  const closeSheet = () => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
      const sheet = openSheetRef.current;
      if (sheet && actor && canEdit) {
        triggerSave(
          sheet.id,
          sheetTitleRef.current,
          gridData,
          sheet.projectId,
          true,
        );
      }
    }
    setOpenSheet(null);
    setEditingCell(null);
    setSelectedCell(null);
    setSaveStatus("idle");
  };

  // ── Add/delete rows and columns ───────────────────────────────────────────────
  const addRow = () => {
    if (!openSheet || !canEdit) return;
    const numCols = gridData[0]?.length ?? 1;
    const newRow = Array.from({ length: numCols }, () => "");
    const next = [...gridData, newRow];
    setGridData(next);
    triggerSave(openSheet.id, sheetTitleRef.current, next, openSheet.projectId);
  };

  const deleteRow = () => {
    if (!openSheet || !canEdit || gridData.length <= 1) return;
    const next = gridData.slice(0, -1);
    setGridData(next);
    setEditingCell(null);
    setSelectedCell(null);
    triggerSave(openSheet.id, sheetTitleRef.current, next, openSheet.projectId);
  };

  const addColumn = () => {
    if (!openSheet || !canEdit) return;
    const next = gridData.map((row) => [...row, ""]);
    setGridData(next);
    triggerSave(openSheet.id, sheetTitleRef.current, next, openSheet.projectId);
  };

  const deleteColumn = () => {
    if (!openSheet || !canEdit || (gridData[0]?.length ?? 0) <= 1) return;
    const next = gridData.map((row) => row.slice(0, -1));
    setGridData(next);
    setEditingCell(null);
    setSelectedCell(null);
    triggerSave(openSheet.id, sheetTitleRef.current, next, openSheet.projectId);
  };

  // ── Create sheet ──────────────────────────────────────────────────────────────
  const createSheet = async () => {
    if (!canEdit || !actor) return;
    const now = new Date().toISOString();
    const newSheet: SheetMeta = {
      id: `sh-${Date.now()}`,
      projectId: activeProjectId ?? "",
      title: "Untitled Sheet",
      rows: Array.from({ length: 6 }, () =>
        Array.from({ length: 5 }, () => ""),
      ),
      updatedAt: now,
      updatedAtISO: now,
      tags: [],
    };
    setSheets((prev) => [newSheet, ...prev]);
    openSheetHandler(newSheet);
    try {
      await actor.createSheet({
        id: newSheet.id,
        projectId: newSheet.projectId,
        title: newSheet.title,
        rows: newSheet.rows,
        updatedAt: newSheet.updatedAt,
      });
    } catch {
      // silent — sheet available locally
    }
  };

  // ── Delete sheet ──────────────────────────────────────────────────────────────
  const deleteSheet = async (id: string) => {
    setSheets((prev) => prev.filter((s) => s.id !== id));
    setConfirmDeleteId(null);
    try {
      await actor?.deleteSheet(id);
    } catch {
      // silent
    }
  };

  // ── Title save ────────────────────────────────────────────────────────────────
  const handleTitleBlur = () => {
    if (!openSheet) return;
    const trimmed = sheetTitle.trim() || "Untitled Sheet";
    setSheetTitle(trimmed);
    setOpenSheet((prev) => (prev ? { ...prev, title: trimmed } : prev));
    triggerSave(openSheet.id, trimmed, gridData, openSheet.projectId);
  };

  // ── Cell editing ──────────────────────────────────────────────────────────────
  const startEdit = (row: number, col: number) => {
    if (!canEdit) return;
    const val = gridData[row]?.[col] ?? "";
    setEditingCell({ row, col });
    setSelectedCell({ row, col });
    setCellDraft(val);
  };

  const commitEdit = useCallback(
    (row: number, col: number, moveRow = 0, moveCol = 0) => {
      const draft = cellDraft;
      setGridData((prev) => {
        const next = prev.map((r) => [...r]);
        if (next[row]) next[row][col] = draft;
        const sheet = openSheetRef.current;
        if (sheet) {
          triggerSave(sheet.id, sheetTitleRef.current, next, sheet.projectId);
        }
        return next;
      });
      const numRows = gridData.length;
      const numCols = gridData[0]?.length ?? 0;
      const nextRow = row + moveRow;
      const nextCol = col + moveCol;
      if (moveRow !== 0 || moveCol !== 0) {
        if (
          nextRow >= 0 &&
          nextRow < numRows &&
          nextCol >= 0 &&
          nextCol < numCols
        ) {
          const val = gridData[nextRow]?.[nextCol] ?? "";
          setEditingCell({ row: nextRow, col: nextCol });
          setSelectedCell({ row: nextRow, col: nextCol });
          setCellDraft(val);
        } else {
          setEditingCell(null);
        }
      } else {
        setEditingCell(null);
      }
    },
    [cellDraft, gridData, triggerSave],
  );

  const handleCellKeyDown = (
    e: React.KeyboardEvent,
    row: number,
    col: number,
  ) => {
    const numCols = gridData[0]?.length ?? 0;
    if (e.key === "Tab") {
      e.preventDefault();
      const nextCol = col + 1;
      if (nextCol < numCols) {
        commitEdit(row, col, 0, 1);
      } else {
        commitEdit(row, col, 1, -col);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      commitEdit(row, col, 1, 0);
    } else if (e.key === "Escape") {
      setEditingCell(null);
    }
  };

  // ── Formula bar ───────────────────────────────────────────────────────────────
  const formulaBarValue = selectedCell
    ? editingCell?.row === selectedCell.row &&
      editingCell?.col === selectedCell.col
      ? cellDraft
      : (gridData[selectedCell.row]?.[selectedCell.col] ?? "")
    : "";

  const handleFormulaBarChange = (val: string) => {
    setCellDraft(val);
    if (!selectedCell) return;
    if (!editingCell)
      setEditingCell({ row: selectedCell.row, col: selectedCell.col });
  };

  const handleFormulaBarKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (!selectedCell) return;
    if (e.key === "Enter") {
      e.preventDefault();
      commitEdit(selectedCell.row, selectedCell.col);
    } else if (e.key === "Escape") {
      setEditingCell(null);
      setCellDraft(gridData[selectedCell.row]?.[selectedCell.col] ?? "");
    }
  };

  const selectedCellLabel = selectedCell
    ? `${colIdxToLetter(selectedCell.col)}${selectedCell.row + 1}`
    : "";

  const displayedSheets = filterSheets(sheets, filter, "");
  const numCols = gridData[0]?.length ?? 0;

  // ── Editor view ───────────────────────────────────────────────────────────────
  if (openSheet) {
    return (
      <div className="flex flex-col h-full overflow-hidden">
        {/* Back row */}
        <div className="h-10 shrink-0 border-b border-border flex items-center gap-3 px-4">
          <button
            type="button"
            onClick={closeSheet}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors duration-150"
            data-ocid="sheets.grid.back_button"
          >
            <ArrowLeft size={13} />
            <span>Sheets</span>
          </button>
          <span className="text-muted-foreground/40 text-xs">/</span>
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            <Table2
              size={13}
              style={{ color: APP_COLORS.sheets }}
              className="shrink-0"
            />
            <input
              value={sheetTitle}
              onChange={(e) => setSheetTitle(e.target.value)}
              onBlur={handleTitleBlur}
              disabled={!canEdit}
              className="text-sm font-medium bg-transparent border-none outline-none focus:underline decoration-muted-foreground/50 truncate min-w-0 flex-1"
              data-ocid="sheets.grid.title_input"
            />
          </div>
          <SaveIndicator status={saveStatus} />
          {!canEdit && (
            <span className="text-xs text-muted-foreground italic shrink-0">
              Read-only
            </span>
          )}
        </div>

        {!canEdit && (
          <div className="px-4 pt-3 shrink-0">
            <ReadOnlyBanner />
          </div>
        )}

        {/* Formula bar */}
        <div className="h-9 flex items-center gap-2 px-4 border-b border-border shrink-0 bg-muted/30">
          {/* f(x) label */}
          <span className="text-xs text-muted-foreground font-mono w-12 shrink-0 text-center">
            {selectedCellLabel ? (
              selectedCellLabel
            ) : (
              <span className="text-muted-foreground/50">f(x)</span>
            )}
          </span>
          <div className="border-r border-border h-4 shrink-0" />
          <input
            value={formulaBarValue}
            onChange={(e) => canEdit && handleFormulaBarChange(e.target.value)}
            onKeyDown={handleFormulaBarKeyDown}
            readOnly={!canEdit}
            placeholder="Select a cell or enter a formula"
            className="flex-1 text-sm font-mono bg-transparent outline-none text-foreground placeholder:text-muted-foreground/40 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded px-1"
            data-ocid="sheets.formula.bar"
          />
          {canEdit && (
            <div className="flex items-center gap-1 border-l border-border pl-2 ml-1 shrink-0">
              <button
                type="button"
                onClick={addRow}
                className="flex items-center gap-1 h-6 px-2 rounded text-[11px] text-muted-foreground hover:bg-accent hover:text-foreground transition-colors duration-150 border border-border"
                title="Add row"
                data-ocid="sheets.grid.add_row"
              >
                <Plus size={10} />
                Row
              </button>
              <button
                type="button"
                onClick={deleteRow}
                disabled={gridData.length <= 1}
                className="flex items-center gap-1 h-6 px-2 rounded text-[11px] text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors duration-150 border border-border disabled:opacity-30 disabled:cursor-not-allowed"
                title="Delete last row"
                data-ocid="sheets.grid.delete_row"
              >
                <Minus size={10} />
                Row
              </button>
              <div className="w-px h-4 bg-border" />
              <button
                type="button"
                onClick={addColumn}
                className="flex items-center gap-1 h-6 px-2 rounded text-[11px] text-muted-foreground hover:bg-accent hover:text-foreground transition-colors duration-150 border border-border"
                title="Add column"
                data-ocid="sheets.grid.add_col"
              >
                <Plus size={10} />
                Col
              </button>
              <button
                type="button"
                onClick={deleteColumn}
                disabled={(gridData[0]?.length ?? 0) <= 1}
                className="flex items-center gap-1 h-6 px-2 rounded text-[11px] text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors duration-150 border border-border disabled:opacity-30 disabled:cursor-not-allowed"
                title="Delete last column"
                data-ocid="sheets.grid.delete_col"
              >
                <Minus size={10} />
                Col
              </button>
            </div>
          )}
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-auto">
          {/* Mobile hint — visible only on portrait phones */}
          <div className="block sm:hidden px-4 py-2 text-[11px] text-muted-foreground bg-muted/30 border-b border-border">
            Scroll horizontally to see all columns. Rotate for a better view.
          </div>
          <div className="overflow-x-auto min-w-full">
            <table
              className="border-collapse text-sm"
              style={{ tableLayout: "auto", minWidth: "100%" }}
              data-ocid="sheets.grid.table"
            >
              <thead>
                <tr>
                  <th className="h-8 w-8 min-w-[32px] border border-border bg-muted/50 sticky top-0 z-10" />
                  {Array.from({ length: numCols }, (_, ci) => (
                    <th
                      key={colIdxToLetter(ci)}
                      className="h-8 min-w-[80px] border border-border text-xs font-medium text-muted-foreground text-center bg-muted/50 sticky top-0 z-10"
                    >
                      {colIdxToLetter(ci)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {gridData.map((row, rIdx) => (
                  <tr key={`sr-${openSheet.id}-${rIdx}`}>
                    <td className="h-8 w-8 min-w-[32px] border border-border text-center text-xs text-muted-foreground select-none bg-muted/30 sticky left-0 z-10">
                      {rIdx + 1}
                    </td>
                    {row.map((cell, cIdx) => {
                      const isEditing =
                        editingCell?.row === rIdx && editingCell?.col === cIdx;
                      const isSelected =
                        selectedCell?.row === rIdx &&
                        selectedCell?.col === cIdx;
                      const isFormula = cell.startsWith("=");
                      const displayValue = isFormula
                        ? evaluateFormula(cell, gridData)
                        : cell;
                      return (
                        <GridCell
                          key={`sc-${openSheet.id}-${rIdx}-${cIdx}`}
                          rawValue={cell}
                          displayValue={displayValue}
                          rIdx={rIdx}
                          cIdx={cIdx}
                          isEditing={isEditing}
                          isSelected={isSelected}
                          cellDraft={cellDraft}
                          canEdit={canEdit}
                          isFormula={isFormula}
                          onStartEdit={startEdit}
                          onCellChange={setCellDraft}
                          onCellBlur={commitEdit}
                          onCellKeyDown={handleCellKeyDown}
                        />
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Status bar */}
        <div className="shrink-0 px-4 py-1.5 border-t border-border text-xs text-muted-foreground flex items-center gap-3">
          <span>
            {gridData.length} rows &times; {numCols} cols
          </span>
          <span className="text-muted-foreground/40">&bull;</span>
          <span style={{ color: APP_COLORS.sheets }}>
            Green cells contain formulas
          </span>
        </div>
      </div>
    );
  }

  // ── List view ──────────────────────────────────────────────────────────────────
  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Action bar — always reserve space to prevent layout shift */}
      <div
        className="flex items-center justify-end gap-4 px-4 py-2 border-b border-border shrink-0"
        style={{ minHeight: "44px" }}
      >
        {canEdit && (
          <Button
            size="sm"
            className="h-8 px-3 text-xs font-medium gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={createSheet}
            data-ocid="sheets.new.primary_button"
          >
            <Plus size={13} />
            New Sheet
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-border shrink-0">
        <FilterTabs tabs={filters} active={filter} onChange={setFilter} />
      </div>

      {!canEdit && (
        <div className="px-4 pt-3 shrink-0">
          <ReadOnlyBanner />
        </div>
      )}

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <SheetsSkeleton />
        ) : displayedSheets.length === 0 ? (
          <EmptyState
            icon={<Grid3x3 size={32} style={{ color: APP_COLORS.sheets }} />}
            heading="No sheets yet"
            subtext={
              canEdit
                ? "Create your first sheet to get started."
                : "No sheets available."
            }
            action={
              canEdit ? (
                <Button
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  onClick={createSheet}
                  data-ocid="sheets.empty.create_button"
                >
                  <Plus size={13} className="mr-1.5" />
                  Create your first sheet
                </Button>
              ) : undefined
            }
          />
        ) : (
          <ul>
            {displayedSheets.map((sheet, idx) => (
              <li
                key={sheet.id}
                className="flex items-center gap-3 px-4 border-b border-border last:border-0 group hover:bg-accent transition-colors duration-150"
              >
                {/* Open sheet trigger */}
                <button
                  type="button"
                  onClick={() => openSheetHandler(sheet)}
                  className="flex items-center gap-3 flex-1 min-w-0 py-3 text-left"
                  data-ocid={`sheets.sheet.item.${idx + 1}`}
                >
                  <div
                    className="w-7 h-7 rounded flex items-center justify-center shrink-0"
                    style={{ background: `${APP_COLORS.sheets}18` }}
                  >
                    <Table2 size={13} style={{ color: APP_COLORS.sheets }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {sheet.title}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {sheet.rows?.length ?? 0} rows &middot; {sheet.updatedAt}
                    </p>
                  </div>
                </button>

                {/* Tags + inline delete */}
                <div className="flex items-center gap-2 shrink-0 py-3">
                  {sheet.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                  {canEdit && (
                    <div className="flex items-center gap-1">
                      {confirmDeleteId === sheet.id ? (
                        <>
                          <span className="text-xs text-muted-foreground mr-1">
                            Delete?
                          </span>
                          <button
                            type="button"
                            onClick={() => deleteSheet(sheet.id)}
                            className="text-xs px-2 py-0.5 rounded bg-destructive text-destructive-foreground hover:opacity-90 transition-opacity duration-150"
                            data-ocid={`sheets.sheet.confirm_delete.${idx + 1}`}
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground hover:bg-muted/80 transition-colors duration-150"
                            data-ocid={`sheets.sheet.cancel_delete.${idx + 1}`}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(sheet.id)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground"
                          aria-label="Delete sheet"
                          data-ocid={`sheets.sheet.delete.${idx + 1}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
