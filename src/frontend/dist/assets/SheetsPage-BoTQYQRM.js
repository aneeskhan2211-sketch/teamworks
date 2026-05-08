import { c as createLucideIcon, h as useEffectiveRole, u as useBackend, d as useWorkspace, l as useToast, r as reactExports, t as toastMessage, j as jsxRuntimeExports, T as Table2, A as APP_COLORS, R as ReadOnlyBanner, o as Plus, B as Button, E as EmptyState } from "./index-DOQ1pHde.js";
import { F as FilterTabs } from "./FilterTabs-Dm4zInCJ.js";
import { A as ArrowLeft, S as SaveIndicator } from "./SaveIndicator-B0BtVXHy.js";
import { M as Minus } from "./minus-CGhXEBwV.js";
import { T as Trash2 } from "./trash-2-db0hXM_t.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
];
const Grid3x3 = createLucideIcon("grid-3x3", __iconNode);
const SAMPLE_INITIAL_DATA = {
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
      "=SUM(F2:F6)"
    ]
  ],
  "Team Capacity Planning": [
    ["Name", "Role", "Week 1", "Week 2", "Week 3", "Avg Hours"],
    ["Alex Chen", "Engineering Lead", "40", "40", "32", "=AVG(C2:E2)"],
    ["Jordan Lee", "Backend Engineer", "40", "36", "40", "=AVG(C3:E3)"],
    ["Maya Patel", "Product Designer", "32", "40", "40", "=AVG(C4:E4)"],
    ["Sam Rivera", "Frontend Engineer", "40", "40", "24", "=AVG(C5:E5)"]
  ],
  "Product Metrics Dashboard": [
    ["Metric", "Current", "Target", "Count", "Status"],
    ["Monthly Active Users", "4820", "5000", "1", "On Track"],
    ["Avg Session Duration", "8", "10", "1", "Behind"],
    ["Feature Adoption Rate", "61", "70", "1", "Behind"],
    ["NPS Score", "47", "50", "1", "On Track"],
    ["Churn Rate", "2.1", "2.0", "1", "Watch"],
    ["Total", "=SUM(B2:B6)", "=SUM(C2:C6)", "=COUNT(D2:D6)", "Summary"]
  ]
};
const SEED_SHEETS = [
  {
    id: "sh-1",
    projectId: "",
    title: "Q2 Budget Tracker",
    rows: SAMPLE_INITIAL_DATA["Q2 Budget Tracker"] ?? [],
    updatedAt: "Yesterday",
    updatedAtISO: "2026-04-04T16:00:00Z",
    tags: ["finance", "q2"]
  },
  {
    id: "sh-2",
    projectId: "",
    title: "Team Capacity Planning",
    rows: SAMPLE_INITIAL_DATA["Team Capacity Planning"] ?? [],
    updatedAt: "3 days ago",
    updatedAtISO: "2026-04-02T10:00:00Z",
    tags: ["hr", "planning"]
  },
  {
    id: "sh-3",
    projectId: "",
    title: "Product Metrics Dashboard",
    rows: SAMPLE_INITIAL_DATA["Product Metrics Dashboard"] ?? [],
    updatedAt: "1 week ago",
    updatedAtISO: "2026-03-29T09:00:00Z",
    tags: ["metrics", "product"]
  }
];
function getInitialData(title) {
  return SAMPLE_INITIAL_DATA[title] ?? Array.from({ length: 6 }, () => Array.from({ length: 5 }, () => ""));
}
function colLetterToIndex(col) {
  const upper = col.toUpperCase();
  let result = 0;
  for (let i = 0; i < upper.length; i++) {
    result = result * 26 + (upper.charCodeAt(i) - 64);
  }
  return result - 1;
}
function parseCellRef(ref) {
  const m = ref.match(/^([A-Za-z]+)(\d+)$/);
  if (!m) return null;
  const col = colLetterToIndex(m[1]);
  const row = Number.parseInt(m[2], 10) - 1;
  return [row, col];
}
function getCellNum(ref, grid, evaluating = /* @__PURE__ */ new Set()) {
  var _a;
  const pos = parseCellRef(ref);
  if (!pos) return Number.NaN;
  const [r, c] = pos;
  const cellKey = `${r}:${c}`;
  if (evaluating.has(cellKey)) return 0;
  const val = ((_a = grid[r]) == null ? void 0 : _a[c]) ?? "";
  if (val.startsWith("=")) {
    const nextEvaluating = new Set(evaluating);
    nextEvaluating.add(cellKey);
    const evaled = evaluateFormula(val, grid, nextEvaluating);
    return Number.parseFloat(evaled);
  }
  return Number.parseFloat(val.replace(/[,$]/g, ""));
}
function expandRange(range, grid, evaluating) {
  var _a;
  const parts = range.split(":");
  if (parts.length !== 2) return [];
  const start = parseCellRef(parts[0].trim());
  const end = parseCellRef(parts[1].trim());
  if (!start || !end) return [];
  const [startRow, startCol] = start;
  const [endRow, endCol] = end;
  const values = [];
  for (let r = startRow; r <= endRow; r++) {
    for (let c = startCol; c <= endCol; c++) {
      const val = ((_a = grid[r]) == null ? void 0 : _a[c]) ?? "";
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
function evaluateFormula(formula, grid, evaluating = /* @__PURE__ */ new Set()) {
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
      const numsB = [];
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
function formatNum(n) {
  if (Number.isNaN(n) || !Number.isFinite(n)) return "#ERR";
  return Number.isInteger(n) ? String(n) : n.toFixed(2);
}
function colIdxToLetter(idx) {
  let result = "";
  let n = idx + 1;
  while (n > 0) {
    const rem = (n - 1) % 26;
    result = String.fromCharCode(65 + rem) + result;
    n = Math.floor((n - 1) / 26);
  }
  return result;
}
function SheetsSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col", children: ["sk1", "sk2", "sk3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 px-4 py-3 border-b border-border",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded bg-muted animate-pulse shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-40 rounded bg-muted animate-pulse mb-1.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 w-24 rounded bg-muted animate-pulse opacity-60" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 w-16 rounded bg-muted animate-pulse" })
      ]
    },
    k
  )) });
}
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
  onCellKeyDown
}) {
  const isHeader = rIdx === 0;
  let tdClass = "h-8 min-w-[80px] border border-border text-sm px-1.5 relative";
  if (isHeader) {
    tdClass += " bg-muted/50 font-medium text-muted-foreground text-center sticky top-0 z-10";
  } else if (isEditing) {
    tdClass += " bg-card";
  } else if (isFormula) {
    tdClass += " bg-green-50 dark:bg-green-950/20";
  } else {
    tdClass += " bg-card";
  }
  if (isSelected && !isEditing) tdClass += " ring-2 ring-primary ring-inset";
  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: keyboard nav handled by inner input
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "td",
      {
        onClick: () => !isEditing && onStartEdit(rIdx, cIdx),
        className: tdClass,
        style: { cursor: canEdit ? "cell" : "default", maxWidth: "180px" },
        children: isEditing ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: cellDraft,
            onChange: (e) => onCellChange(e.target.value),
            onBlur: () => onCellBlur(rIdx, cIdx),
            onKeyDown: (e) => onCellKeyDown(e, rIdx, cIdx),
            className: "absolute inset-0 w-full h-full px-1.5 text-sm outline-none bg-card text-foreground font-mono focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            style: { fontWeight: isHeader ? 600 : 400 },
            autoFocus: true,
            "data-ocid": "sheets.cell.input"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `truncate w-full h-full flex items-center ${isHeader ? "justify-center" : "justify-end"}`,
            style: {
              fontWeight: isHeader ? 600 : 400,
              color: isFormula && !isHeader ? APP_COLORS.sheets : void 0
            },
            children: displayValue
          }
        )
      }
    )
  );
}
function filterSheets(sheets, filter, search) {
  const now = /* @__PURE__ */ new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3);
  let filtered = sheets;
  switch (filter) {
    case "Recent":
      filtered = sheets.filter((s) => new Date(s.updatedAtISO) >= sevenDaysAgo);
      break;
    case "Shared":
      filtered = sheets.filter((s) => s.projectId !== "");
      break;
  }
  if (search.trim()) {
    const q = search.trim().toLowerCase();
    filtered = filtered.filter((s) => s.title.toLowerCase().includes(q));
  }
  return filtered;
}
function SheetsPage() {
  var _a, _b, _c;
  const { canEdit } = useEffectiveRole();
  const { backend: actor, isFetching } = useBackend();
  const { activeProjectId } = useWorkspace();
  const toast = useToast();
  const [filter, setFilter] = reactExports.useState("All");
  const filters = ["All", "Recent", "Shared"];
  const [sheets, setSheets] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [confirmDeleteId, setConfirmDeleteId] = reactExports.useState(null);
  const [openSheet, setOpenSheet] = reactExports.useState(null);
  const [sheetTitle, setSheetTitle] = reactExports.useState("");
  const [gridData, setGridData] = reactExports.useState([]);
  const [saveStatus, setSaveStatus] = reactExports.useState(
    "idle"
  );
  const [editingCell, setEditingCell] = reactExports.useState(null);
  const [cellDraft, setCellDraft] = reactExports.useState("");
  const [selectedCell, setSelectedCell] = reactExports.useState(null);
  const saveTimerRef = reactExports.useRef(null);
  const openSheetRef = reactExports.useRef(null);
  const sheetTitleRef = reactExports.useRef(sheetTitle);
  reactExports.useEffect(() => {
    openSheetRef.current = openSheet;
  }, [openSheet]);
  reactExports.useEffect(() => {
    sheetTitleRef.current = sheetTitle;
  }, [sheetTitle]);
  reactExports.useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const result = await actor.getSheets();
        if (!cancelled) {
          const enriched = result.map((s) => ({
            ...s,
            tags: s.tags ?? [],
            updatedAtISO: s.updatedAt
          }));
          setSheets(enriched.length > 0 ? enriched : SEED_SHEETS);
          setIsLoading(false);
        }
      } catch (err) {
        toast.error(toastMessage(err, "load spreadsheets"), {
          category: "polling-sheets"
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
  const triggerSave = reactExports.useCallback(
    (sheetId, title, data, projectId, immediate = false) => {
      if (!actor || !canEdit) return;
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      setSaveStatus("saving");
      const delay = immediate ? 0 : 500;
      saveTimerRef.current = setTimeout(async () => {
        try {
          const now = (/* @__PURE__ */ new Date()).toISOString();
          await actor.updateSheet({
            id: sheetId,
            projectId,
            title,
            rows: data,
            updatedAt: now
          });
          setSheets(
            (prev) => prev.map(
              (s) => s.id === sheetId ? { ...s, rows: data, updatedAt: now } : s
            )
          );
          setSaveStatus("saved");
          setTimeout(() => setSaveStatus("idle"), 2e3);
        } catch (saveErr) {
          setSaveStatus("idle");
          toast.error(toastMessage(saveErr, "save spreadsheet"));
        }
      }, delay);
    },
    [actor, canEdit, toast]
  );
  const openSheetHandler = (sheet) => {
    setOpenSheet(sheet);
    setSheetTitle(sheet.title);
    const savedRows = sheet.rows && sheet.rows.length > 0 ? sheet.rows : getInitialData(sheet.title);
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
          true
        );
      }
    }
    setOpenSheet(null);
    setEditingCell(null);
    setSelectedCell(null);
    setSaveStatus("idle");
  };
  const addRow = () => {
    var _a2;
    if (!openSheet || !canEdit) return;
    const numCols2 = ((_a2 = gridData[0]) == null ? void 0 : _a2.length) ?? 1;
    const newRow = Array.from({ length: numCols2 }, () => "");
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
    var _a2;
    if (!openSheet || !canEdit || (((_a2 = gridData[0]) == null ? void 0 : _a2.length) ?? 0) <= 1) return;
    const next = gridData.map((row) => row.slice(0, -1));
    setGridData(next);
    setEditingCell(null);
    setSelectedCell(null);
    triggerSave(openSheet.id, sheetTitleRef.current, next, openSheet.projectId);
  };
  const createSheet = async () => {
    if (!canEdit || !actor) return;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const newSheet = {
      id: `sh-${Date.now()}`,
      projectId: activeProjectId ?? "",
      title: "Untitled Sheet",
      rows: Array.from(
        { length: 6 },
        () => Array.from({ length: 5 }, () => "")
      ),
      updatedAt: now,
      updatedAtISO: now,
      tags: []
    };
    setSheets((prev) => [newSheet, ...prev]);
    openSheetHandler(newSheet);
    try {
      await actor.createSheet({
        id: newSheet.id,
        projectId: newSheet.projectId,
        title: newSheet.title,
        rows: newSheet.rows,
        updatedAt: newSheet.updatedAt
      });
    } catch {
    }
  };
  const deleteSheet = async (id) => {
    setSheets((prev) => prev.filter((s) => s.id !== id));
    setConfirmDeleteId(null);
    try {
      await (actor == null ? void 0 : actor.deleteSheet(id));
    } catch {
    }
  };
  const handleTitleBlur = () => {
    if (!openSheet) return;
    const trimmed = sheetTitle.trim() || "Untitled Sheet";
    setSheetTitle(trimmed);
    setOpenSheet((prev) => prev ? { ...prev, title: trimmed } : prev);
    triggerSave(openSheet.id, trimmed, gridData, openSheet.projectId);
  };
  const startEdit = (row, col) => {
    var _a2;
    if (!canEdit) return;
    const val = ((_a2 = gridData[row]) == null ? void 0 : _a2[col]) ?? "";
    setEditingCell({ row, col });
    setSelectedCell({ row, col });
    setCellDraft(val);
  };
  const commitEdit = reactExports.useCallback(
    (row, col, moveRow = 0, moveCol = 0) => {
      var _a2, _b2;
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
      const numCols2 = ((_a2 = gridData[0]) == null ? void 0 : _a2.length) ?? 0;
      const nextRow = row + moveRow;
      const nextCol = col + moveCol;
      if (moveRow !== 0 || moveCol !== 0) {
        if (nextRow >= 0 && nextRow < numRows && nextCol >= 0 && nextCol < numCols2) {
          const val = ((_b2 = gridData[nextRow]) == null ? void 0 : _b2[nextCol]) ?? "";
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
    [cellDraft, gridData, triggerSave]
  );
  const handleCellKeyDown = (e, row, col) => {
    var _a2;
    const numCols2 = ((_a2 = gridData[0]) == null ? void 0 : _a2.length) ?? 0;
    if (e.key === "Tab") {
      e.preventDefault();
      const nextCol = col + 1;
      if (nextCol < numCols2) {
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
  const formulaBarValue = selectedCell ? (editingCell == null ? void 0 : editingCell.row) === selectedCell.row && (editingCell == null ? void 0 : editingCell.col) === selectedCell.col ? cellDraft : ((_a = gridData[selectedCell.row]) == null ? void 0 : _a[selectedCell.col]) ?? "" : "";
  const handleFormulaBarChange = (val) => {
    setCellDraft(val);
    if (!selectedCell) return;
    if (!editingCell)
      setEditingCell({ row: selectedCell.row, col: selectedCell.col });
  };
  const handleFormulaBarKeyDown = (e) => {
    var _a2;
    if (!selectedCell) return;
    if (e.key === "Enter") {
      e.preventDefault();
      commitEdit(selectedCell.row, selectedCell.col);
    } else if (e.key === "Escape") {
      setEditingCell(null);
      setCellDraft(((_a2 = gridData[selectedCell.row]) == null ? void 0 : _a2[selectedCell.col]) ?? "");
    }
  };
  const selectedCellLabel = selectedCell ? `${colIdxToLetter(selectedCell.col)}${selectedCell.row + 1}` : "";
  const displayedSheets = filterSheets(sheets, filter, "");
  const numCols = ((_b = gridData[0]) == null ? void 0 : _b.length) ?? 0;
  if (openSheet) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-10 shrink-0 border-b border-border flex items-center gap-3 px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: closeSheet,
            className: "flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors duration-150",
            "data-ocid": "sheets.grid.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 13 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sheets" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40 text-xs", children: "/" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Table2,
            {
              size: 13,
              style: { color: APP_COLORS.sheets },
              className: "shrink-0"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              value: sheetTitle,
              onChange: (e) => setSheetTitle(e.target.value),
              onBlur: handleTitleBlur,
              disabled: !canEdit,
              className: "text-sm font-medium bg-transparent border-none outline-none focus:underline decoration-muted-foreground/50 truncate min-w-0 flex-1",
              "data-ocid": "sheets.grid.title_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SaveIndicator, { status: saveStatus }),
        !canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground italic shrink-0", children: "Read-only" })
      ] }),
      !canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pt-3 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReadOnlyBanner, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-9 flex items-center gap-2 px-4 border-b border-border shrink-0 bg-muted/30", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono w-12 shrink-0 text-center", children: selectedCellLabel ? selectedCellLabel : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/50", children: "f(x)" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-r border-border h-4 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            value: formulaBarValue,
            onChange: (e) => canEdit && handleFormulaBarChange(e.target.value),
            onKeyDown: handleFormulaBarKeyDown,
            readOnly: !canEdit,
            placeholder: "Select a cell or enter a formula",
            className: "flex-1 text-sm font-mono bg-transparent outline-none text-foreground placeholder:text-muted-foreground/40 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded px-1",
            "data-ocid": "sheets.formula.bar"
          }
        ),
        canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 border-l border-border pl-2 ml-1 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: addRow,
              className: "flex items-center gap-1 h-6 px-2 rounded text-[11px] text-muted-foreground hover:bg-accent hover:text-foreground transition-colors duration-150 border border-border",
              title: "Add row",
              "data-ocid": "sheets.grid.add_row",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 10 }),
                "Row"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: deleteRow,
              disabled: gridData.length <= 1,
              className: "flex items-center gap-1 h-6 px-2 rounded text-[11px] text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors duration-150 border border-border disabled:opacity-30 disabled:cursor-not-allowed",
              title: "Delete last row",
              "data-ocid": "sheets.grid.delete_row",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 10 }),
                "Row"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-4 bg-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: addColumn,
              className: "flex items-center gap-1 h-6 px-2 rounded text-[11px] text-muted-foreground hover:bg-accent hover:text-foreground transition-colors duration-150 border border-border",
              title: "Add column",
              "data-ocid": "sheets.grid.add_col",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 10 }),
                "Col"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: deleteColumn,
              disabled: (((_c = gridData[0]) == null ? void 0 : _c.length) ?? 0) <= 1,
              className: "flex items-center gap-1 h-6 px-2 rounded text-[11px] text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors duration-150 border border-border disabled:opacity-30 disabled:cursor-not-allowed",
              title: "Delete last column",
              "data-ocid": "sheets.grid.delete_col",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 10 }),
                "Col"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "block sm:hidden px-4 py-2 text-[11px] text-muted-foreground bg-muted/30 border-b border-border", children: "Scroll horizontally to see all columns. Rotate for a better view." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto min-w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "table",
          {
            className: "border-collapse text-sm",
            style: { tableLayout: "auto", minWidth: "100%" },
            "data-ocid": "sheets.grid.table",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "h-8 w-8 min-w-[32px] border border-border bg-muted/50 sticky top-0 z-10" }),
                Array.from({ length: numCols }, (_, ci) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "th",
                  {
                    className: "h-8 min-w-[80px] border border-border text-xs font-medium text-muted-foreground text-center bg-muted/50 sticky top-0 z-10",
                    children: colIdxToLetter(ci)
                  },
                  colIdxToLetter(ci)
                ))
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: gridData.map((row, rIdx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "h-8 w-8 min-w-[32px] border border-border text-center text-xs text-muted-foreground select-none bg-muted/30 sticky left-0 z-10", children: rIdx + 1 }),
                row.map((cell, cIdx) => {
                  const isEditing = (editingCell == null ? void 0 : editingCell.row) === rIdx && (editingCell == null ? void 0 : editingCell.col) === cIdx;
                  const isSelected = (selectedCell == null ? void 0 : selectedCell.row) === rIdx && (selectedCell == null ? void 0 : selectedCell.col) === cIdx;
                  const isFormula = cell.startsWith("=");
                  const displayValue = isFormula ? evaluateFormula(cell, gridData) : cell;
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    GridCell,
                    {
                      rawValue: cell,
                      displayValue,
                      rIdx,
                      cIdx,
                      isEditing,
                      isSelected,
                      cellDraft,
                      canEdit,
                      isFormula,
                      onStartEdit: startEdit,
                      onCellChange: setCellDraft,
                      onCellBlur: commitEdit,
                      onCellKeyDown: handleCellKeyDown
                    },
                    `sc-${openSheet.id}-${rIdx}-${cIdx}`
                  );
                })
              ] }, `sr-${openSheet.id}-${rIdx}`)) })
            ]
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "shrink-0 px-4 py-1.5 border-t border-border text-xs text-muted-foreground flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          gridData.length,
          " rows × ",
          numCols,
          " cols"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: "•" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: APP_COLORS.sheets }, children: "Green cells contain formulas" })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-end gap-4 px-4 py-2 border-b border-border shrink-0",
        style: { minHeight: "44px" },
        children: canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "h-8 px-3 text-xs font-medium gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed",
            onClick: createSheet,
            "data-ocid": "sheets.new.primary_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 }),
              "New Sheet"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 px-4 py-2.5 border-b border-border shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FilterTabs, { tabs: filters, active: filter, onChange: setFilter }) }),
    !canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pt-3 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReadOnlyBanner, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(SheetsSkeleton, {}) : displayedSheets.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Grid3x3, { size: 32, style: { color: APP_COLORS.sheets } }),
        heading: "No sheets yet",
        subtext: canEdit ? "Create your first sheet to get started." : "No sheets available.",
        action: canEdit ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            className: "bg-primary text-primary-foreground hover:bg-primary/90",
            onClick: createSheet,
            "data-ocid": "sheets.empty.create_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13, className: "mr-1.5" }),
              "Create your first sheet"
            ]
          }
        ) : void 0
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: displayedSheets.map((sheet, idx) => {
      var _a2;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "li",
        {
          className: "flex items-center gap-3 px-4 border-b border-border last:border-0 group hover:bg-accent transition-colors duration-150",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => openSheetHandler(sheet),
                className: "flex items-center gap-3 flex-1 min-w-0 py-3 text-left",
                "data-ocid": `sheets.sheet.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-7 h-7 rounded flex items-center justify-center shrink-0",
                      style: { background: `${APP_COLORS.sheets}18` },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Table2, { size: 13, style: { color: APP_COLORS.sheets } })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: sheet.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
                      ((_a2 = sheet.rows) == null ? void 0 : _a2.length) ?? 0,
                      " rows · ",
                      sheet.updatedAt
                    ] })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0 py-3", children: [
              sheet.tags.slice(0, 2).map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-xs px-1.5 py-0.5 rounded bg-muted text-muted-foreground",
                  children: tag
                },
                tag
              )),
              canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: confirmDeleteId === sheet.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground mr-1", children: "Delete?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => deleteSheet(sheet.id),
                    className: "text-xs px-2 py-0.5 rounded bg-destructive text-destructive-foreground hover:opacity-90 transition-opacity duration-150",
                    "data-ocid": `sheets.sheet.confirm_delete.${idx + 1}`,
                    children: "Confirm"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setConfirmDeleteId(null),
                    className: "text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground hover:bg-muted/80 transition-colors duration-150",
                    "data-ocid": `sheets.sheet.cancel_delete.${idx + 1}`,
                    children: "Cancel"
                  }
                )
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setConfirmDeleteId(sheet.id),
                  className: "opacity-0 group-hover:opacity-100 transition-opacity duration-150 p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground",
                  "aria-label": "Delete sheet",
                  "data-ocid": `sheets.sheet.delete.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                }
              ) })
            ] })
          ]
        },
        sheet.id
      );
    }) }) })
  ] });
}
export {
  SheetsPage as default,
  evaluateFormula
};
