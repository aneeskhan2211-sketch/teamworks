import { c as createLucideIcon, r as reactExports, h as useEffectiveRole, u as useBackend, d as useWorkspace, l as useToast, j as jsxRuntimeExports, S as STATIC_BG_DARK, X, O as ChevronLeft, a3 as SLIDE_SELECTED_COLOR, Q as ChevronRight, P as Presentation, o as Plus, a4 as SLIDE_DRAG_OVER_BG, a5 as SLIDE_ACTIVE_BG, R as ReadOnlyBanner, a6 as SLIDE_BG_SWATCHES, B as Button, A as APP_COLORS, t as toastMessage } from "./index-DOQ1pHde.js";
import { A as ArrowLeft, S as SaveIndicator } from "./SaveIndicator-B0BtVXHy.js";
import { T as Trash2 } from "./trash-2-db0hXM_t.js";
import { B as Bold, I as Italic, L as List, a as ListOrdered, C as Clock } from "./list-BT8pWyoR.js";
import { M as Minus } from "./minus-CGhXEBwV.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M4 12h8", key: "17cfdx" }],
  ["path", { d: "M4 18V6", key: "1rz3zl" }],
  ["path", { d: "M12 18V6", key: "zqpxq5" }],
  ["path", { d: "m17 12 3-2v8", key: "1hhhft" }]
];
const Heading1 = createLucideIcon("heading-1", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "m21 3-7 7", key: "1l2asr" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M9 21H3v-6", key: "wtvkvv" }]
];
const Maximize2 = createLucideIcon("maximize-2", __iconNode);
const GRADIENTS = {
  "Investor Update — April 2026": `linear-gradient(135deg, ${APP_COLORS.presentations}, ${APP_COLORS.tasks})`,
  "Product Vision 2026": `linear-gradient(135deg, ${APP_COLORS.chat}, ${APP_COLORS.projects})`,
  "Design System Overview": `linear-gradient(135deg, ${APP_COLORS.calendar}, ${APP_COLORS.documents})`
};
const DEFAULT_GRADIENT = `linear-gradient(135deg, ${APP_COLORS.chat}, ${APP_COLORS.projects})`;
const BG_SWATCHES = SLIDE_BG_SWATCHES;
const SEED_PRESENTATIONS = [
  {
    id: "pres-1",
    projectId: "",
    title: "Investor Update — April 2026",
    slides: [
      {
        id: "s1",
        title: "Q2 2026 Highlights",
        body: "**Monthly Active Users** grew *24% QoQ* to 4,820\n• Revenue up 18% — ARR now at $1.2M\n• Closed seed round extension of $500K\n• Launched Internet Identity auth for zero-friction sign-in"
      },
      {
        id: "s2",
        title: "Product Milestones",
        body: "• Shipped 7-app workspace suite\n• Role-based access control live across all apps\n• Sub-100ms load times via ICP edge nodes\n• 99.8% uptime — fully on-chain infrastructure"
      },
      {
        id: "s3",
        title: "Q3 Roadmap & Ask",
        body: "# The Ask\n• Mobile companion apps (iOS + Android) — Q3 target\n• AI-assisted drafting integrated across Docs and Notes\n• Enterprise SSO for teams > 10\n• Seeking **$2M Series A** to accelerate growth"
      }
    ],
    updatedAt: "4 days ago",
    updatedAtISO: "2026-04-01T13:00:00Z",
    gradient: `linear-gradient(135deg, ${APP_COLORS.presentations}, ${APP_COLORS.tasks})`,
    tags: ["investor", "q2"]
  },
  {
    id: "pres-2",
    projectId: "",
    title: "Product Vision 2026",
    slides: [
      {
        id: "s1",
        title: "The Problem We Solve",
        body: "Teams today juggle 5–8 disconnected SaaS tools...\n---\n*Every tool switch costs 23 minutes of focus time.*"
      },
      {
        id: "s2",
        title: "Our Vision",
        body: "A **single workspace** that replaces Google Workspace, Notion, Linear, and Slack for teams of 1–10."
      }
    ],
    updatedAt: "1 week ago",
    updatedAtISO: "2026-03-29T09:00:00Z",
    gradient: `linear-gradient(135deg, ${APP_COLORS.chat}, ${APP_COLORS.projects})`,
    tags: ["product", "vision"]
  },
  {
    id: "pres-3",
    projectId: "",
    title: "Design System Overview",
    slides: [
      {
        id: "s1",
        title: "Design Principles",
        body: "1. Dense but breathable\n2. Keyboard-first\n3. Consistent hierarchy\n4. Motion with purpose"
      },
      {
        id: "s2",
        title: "Color System",
        body: "Built on **OKLCH** — perceptually uniform, easy to reason about lightness.\n---\n*Every color token is purposeful.*"
      }
    ],
    updatedAt: "2 weeks ago",
    updatedAtISO: "2026-03-22T11:00:00Z",
    gradient: `linear-gradient(135deg, ${APP_COLORS.calendar}, ${APP_COLORS.documents})`,
    tags: ["design", "system"]
  }
];
function renderMarkdown(text) {
  const lines = text.split("\n");
  const nodes = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim() === "---") {
      nodes.push(/* @__PURE__ */ jsxRuntimeExports.jsx("hr", { className: "border-white/30 my-3" }, `hr-${i}`));
      continue;
    }
    if (line.startsWith("# ")) {
      nodes.push(
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "text-white text-2xl font-bold mb-2 leading-tight",
            children: inlineMarkdown(line.slice(2))
          },
          `h-${i}`
        )
      );
      continue;
    }
    if (line.startsWith("• ") || line.startsWith("- ")) {
      nodes.push(
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex gap-2 text-white/85 text-lg leading-relaxed mb-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-shrink-0 mt-1", children: "•" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: inlineMarkdown(line.slice(2)) })
            ]
          },
          `li-${i}`
        )
      );
      continue;
    }
    const numberedMatch = line.match(/^(\d+)\. (.+)/);
    if (numberedMatch) {
      nodes.push(
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex gap-2 text-white/85 text-lg leading-relaxed mb-1",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex-shrink-0 font-medium mt-1", children: [
                numberedMatch[1],
                "."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: inlineMarkdown(numberedMatch[2]) })
            ]
          },
          `nl-${i}`
        )
      );
      continue;
    }
    if (line.trim() === "") {
      nodes.push(/* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2" }, `br-${i}`));
      continue;
    }
    nodes.push(
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/85 text-lg leading-relaxed mb-1", children: inlineMarkdown(line) }, `p-${i}`)
    );
  }
  return nodes;
}
function inlineMarkdown(text) {
  const parts = [];
  const pattern = /(\*\*(.+?)\*\*|\*(.+?)\*)/g;
  let lastIdx = 0;
  let match;
  for (match = pattern.exec(text); match !== null; match = pattern.exec(text)) {
    if (match.index > lastIdx) {
      parts.push(text.slice(lastIdx, match.index));
    }
    if (match[0].startsWith("**")) {
      parts.push(
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "font-bold text-white", children: match[2] }, `b-${match.index}`)
      );
    } else {
      parts.push(
        /* @__PURE__ */ jsxRuntimeExports.jsx("em", { className: "italic", children: match[3] }, `i-${match.index}`)
      );
    }
    lastIdx = match.index + match[0].length;
  }
  if (lastIdx < text.length) {
    parts.push(text.slice(lastIdx));
  }
  return parts.length === 1 ? parts[0] : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: parts });
}
function PresentationsSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-6 space-y-2", children: ["pr1", "pr2", "pr3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-4 p-4 rounded-xl border border-border bg-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-10 rounded-lg bg-muted animate-pulse flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-48 rounded bg-muted animate-pulse mb-1.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 w-24 rounded bg-muted animate-pulse opacity-60" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 w-16 rounded bg-muted animate-pulse" })
      ]
    },
    k
  )) });
}
function insertAtCursor(el, before, after, linePrefix) {
  const { selectionStart, selectionEnd, value } = el;
  const selected = value.slice(selectionStart, selectionEnd);
  if (linePrefix !== void 0) {
    const lineStart = value.lastIndexOf("\n", selectionStart - 1) + 1;
    const line = value.slice(lineStart, selectionEnd);
    const newVal = value.slice(0, lineStart) + linePrefix + line + value.slice(selectionEnd);
    return newVal;
  }
  if (before && after) {
    return value.slice(0, selectionStart) + before + selected + after + value.slice(selectionEnd);
  }
  return value.slice(0, selectionStart) + before + value.slice(selectionEnd);
}
function PresentationsPage() {
  const { canEdit } = useEffectiveRole();
  const { backend: actor, isFetching } = useBackend();
  const { activeProjectId } = useWorkspace();
  const toast = useToast();
  const [presentations, setPresentations] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [saveStatus, setSaveStatus] = reactExports.useState(
    "idle"
  );
  const [openPres, setOpenPres] = reactExports.useState(null);
  const [slides, setSlides] = reactExports.useState([]);
  const [activeSlideIdx, setActiveSlideIdx] = reactExports.useState(0);
  const [presenterMode, setPresenterMode] = reactExports.useState(false);
  const [dragOverIdx, setDragOverIdx] = reactExports.useState(null);
  const [hoveredSlideIdx, setHoveredSlideIdx] = reactExports.useState(null);
  const [showNotes, setShowNotes] = reactExports.useState(false);
  const [showThumbnails, setShowThumbnails] = reactExports.useState(true);
  const [customColorOpen, setCustomColorOpen] = reactExports.useState(false);
  const dragSrcIdx = reactExports.useRef(null);
  const bodyTextareaRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const result = await actor.getPresentations();
        if (!cancelled) {
          const enriched = result.map((p) => ({
            ...p,
            gradient: GRADIENTS[p.title] ?? DEFAULT_GRADIENT,
            tags: p.tags ?? [],
            updatedAtISO: p.updatedAt
          }));
          setPresentations(enriched.length > 0 ? enriched : SEED_PRESENTATIONS);
          setIsLoading(false);
        }
      } catch (err) {
        toast.error(toastMessage(err, "load presentations"), {
          category: "polling-presentations"
        });
        if (!cancelled) {
          setPresentations(SEED_PRESENTATIONS);
          setIsLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, toast]);
  function toSlideExt(s) {
    return { ...s, notes: "", bgColor: null };
  }
  const createPresentation = async () => {
    if (!canEdit || !actor) return;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const newSlide = {
      id: `slide-${Date.now()}`,
      title: "Slide 1",
      body: "",
      notes: "",
      bgColor: null
    };
    const newPres = {
      id: `pres-${Date.now()}`,
      projectId: activeProjectId ?? "",
      title: "Untitled Presentation",
      slides: [newSlide],
      updatedAt: now,
      updatedAtISO: now,
      gradient: DEFAULT_GRADIENT,
      tags: []
    };
    setPresentations((prev) => [newPres, ...prev]);
    openPresHandler(newPres);
    try {
      await actor.createPresentation({
        id: newPres.id,
        projectId: newPres.projectId,
        title: newPres.title,
        slides: newPres.slides.map((s) => ({
          id: s.id,
          title: s.title,
          body: s.body
        })),
        updatedAt: newPres.updatedAt
      });
    } catch (err) {
      toast.error(toastMessage(err, "create presentation"));
    }
  };
  const openPresHandler = (pres) => {
    setOpenPres(pres);
    setSlides(pres.slides.map(toSlideExt));
    setActiveSlideIdx(0);
    setPresenterMode(false);
    setShowNotes(false);
    setCustomColorOpen(false);
    setSaveStatus("idle");
  };
  const closePresHandler = async () => {
    if (openPres && actor) {
      setSaveStatus("saving");
      try {
        const updated = {
          id: openPres.id,
          projectId: openPres.projectId,
          title: openPres.title,
          slides: slides.map((s) => ({
            id: s.id,
            title: s.title,
            body: s.body,
            ...s.notes ? { presenterNotes: s.notes } : {}
          })),
          updatedAt: (/* @__PURE__ */ new Date()).toISOString()
        };
        setPresentations(
          (prev) => prev.map(
            (p) => p.id === openPres.id ? { ...p, slides: updated.slides, updatedAt: updated.updatedAt } : p
          )
        );
        await actor.updatePresentation(updated);
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 1e3);
      } catch (err) {
        toast.error(toastMessage(err, "save presentation"));
        setSaveStatus("idle");
      }
    }
    setOpenPres(null);
    setPresenterMode(false);
  };
  const updateSlides = reactExports.useCallback(
    (updated) => {
      setSlides(updated);
      if (openPres) {
        setPresentations(
          (prev) => prev.map(
            (p) => p.id === openPres.id ? { ...p, slides: updated } : p
          )
        );
      }
    },
    [openPres]
  );
  const addSlide = () => {
    const newSlide = {
      id: `slide-${Date.now()}`,
      title: "New Slide",
      body: "",
      notes: "",
      bgColor: null
    };
    const updated = [...slides, newSlide];
    updateSlides(updated);
    setActiveSlideIdx(slides.length);
  };
  const deleteSlide = (idx) => {
    if (slides.length <= 1) return;
    const updated = slides.filter((_, i) => i !== idx);
    updateSlides(updated);
    setActiveSlideIdx(idx >= updated.length ? updated.length - 1 : idx);
  };
  const updateSlideField = (key, val) => {
    const updated = slides.map(
      (s, i) => i === activeSlideIdx ? { ...s, [key]: val } : s
    );
    updateSlides(updated);
  };
  const handleDragStart = (idx) => {
    dragSrcIdx.current = idx;
  };
  const handleDragOver = (e, idx) => {
    e.preventDefault();
    setDragOverIdx(idx);
  };
  const handleDrop = (targetIdx) => {
    const srcIdx = dragSrcIdx.current;
    if (srcIdx === null || srcIdx === targetIdx) {
      setDragOverIdx(null);
      dragSrcIdx.current = null;
      return;
    }
    const updated = [...slides];
    const [moved] = updated.splice(srcIdx, 1);
    updated.splice(targetIdx, 0, moved);
    updateSlides(updated);
    setActiveSlideIdx(targetIdx);
    setDragOverIdx(null);
    dragSrcIdx.current = null;
  };
  const handleDragEnd = () => {
    setDragOverIdx(null);
    dragSrcIdx.current = null;
  };
  reactExports.useEffect(() => {
    if (!presenterMode) return;
    const handler = (e) => {
      if (e.key === "Escape") setPresenterMode(false);
      if (e.key === "ArrowRight" || e.key === "ArrowDown")
        setActiveSlideIdx((i) => Math.min(i + 1, slides.length - 1));
      if (e.key === "ArrowLeft" || e.key === "ArrowUp")
        setActiveSlideIdx((i) => Math.max(i - 1, 0));
      if (e.key === "n" || e.key === "N") setShowNotes((v) => !v);
      if (e.key === "[") setShowThumbnails((v) => !v);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [presenterMode, slides.length]);
  const applyFormat = (type) => {
    const el = bodyTextareaRef.current;
    if (!el) return;
    let newVal = "";
    switch (type) {
      case "bold":
        newVal = insertAtCursor(el, "**", "**");
        break;
      case "italic":
        newVal = insertAtCursor(el, "*", "*");
        break;
      case "bullet":
        newVal = insertAtCursor(el, "", "", "• ");
        break;
      case "numbered":
        newVal = insertAtCursor(el, "", "", "1. ");
        break;
      case "heading":
        newVal = insertAtCursor(el, "", "", "# ");
        break;
      case "divider": {
        const { selectionStart, value } = el;
        const atNewLine = selectionStart === 0 || value[selectionStart - 1] === "\n";
        newVal = `${value.slice(0, selectionStart)}${atNewLine ? "" : "\n"}---
${value.slice(selectionStart)}`;
        break;
      }
    }
    updateSlideField("body", newVal);
    setTimeout(() => el.focus(), 0);
  };
  const activeSlide = slides[activeSlideIdx];
  function slideBg(slide, pres) {
    if (!slide) return pres.gradient;
    return slide.bgColor ?? pres.gradient;
  }
  if (presenterMode && openPres) {
    const bg = slideBg(activeSlide, openPres);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        style: {
          position: "fixed",
          inset: 0,
          zIndex: 100,
          background: STATIC_BG_DARK,
          display: "flex",
          // opacity fade for enter/exit
          transition: "opacity 0.2s ease",
          opacity: 1
        },
        "data-ocid": "presentations.presenter.overlay",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                width: 80,
                flexShrink: 0,
                overflow: "hidden",
                opacity: showThumbnails ? 1 : 0,
                pointerEvents: showThumbnails ? "auto" : "none",
                visibility: showThumbnails ? "visible" : "hidden",
                transition: "opacity 0.2s ease",
                background: "rgba(0,0,0,0.6)",
                display: "flex",
                flexDirection: "column",
                gap: 4,
                padding: "8px 4px"
              },
              children: showThumbnails && slides.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveSlideIdx(i),
                  style: {
                    width: 72,
                    aspectRatio: "16/9",
                    background: s.bgColor ?? openPres.gradient,
                    borderRadius: 4,
                    border: i === activeSlideIdx ? "2px solid white" : "2px solid transparent",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "flex-end",
                    padding: "2px 3px",
                    cursor: "pointer",
                    // Primary color for active, white for active, dimmed for others
                    opacity: i === activeSlideIdx ? 1 : 0.6,
                    transition: "opacity 0.15s ease"
                  },
                  title: s.title,
                  "data-ocid": `presentations.presenter.thumb.${i + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      style: {
                        fontSize: 6,
                        color: "white",
                        lineHeight: 1,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        width: "100%"
                      },
                      children: [
                        i + 1,
                        ". ",
                        s.title
                      ]
                    }
                  )
                },
                s.id
              ))
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col items-center justify-center relative min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setPresenterMode(false),
                className: "absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors duration-150",
                "aria-label": "Exit presenter mode",
                "data-ocid": "presentations.presenter.close",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-full max-w-4xl rounded-2xl overflow-hidden",
                style: { aspectRatio: "16/9", background: bg, maxHeight: "60vh" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "w-full h-full flex flex-col justify-center p-12 relative",
                    style: { background: "rgba(0,0,0,0.15)" },
                    children: [
                      activeSlide ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-white text-3xl font-bold mb-6 leading-tight", children: activeSlide.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col", children: renderMarkdown(activeSlide.body) })
                      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-center", children: "No slides" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-4 right-4 text-white/40 text-sm font-mono", children: [
                        activeSlideIdx + 1,
                        " / ",
                        slides.length
                      ] })
                    ]
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6 mt-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveSlideIdx((i) => Math.max(i - 1, 0)),
                  disabled: activeSlideIdx === 0,
                  className: "w-12 h-12 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors duration-150 disabled:opacity-30",
                  "data-ocid": "presentations.presenter.prev",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 24 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5", children: slides.map((_, i) => {
                var _a;
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setActiveSlideIdx(i),
                    className: "rounded-full",
                    style: {
                      width: "8px",
                      height: "8px",
                      background: SLIDE_SELECTED_COLOR,
                      opacity: i === activeSlideIdx ? 1 : 0.3,
                      transition: "opacity 200ms ease"
                    },
                    "aria-label": `Go to slide ${i + 1}`
                  },
                  `dot-${((_a = slides[i]) == null ? void 0 : _a.id) ?? i}`
                );
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveSlideIdx((i) => Math.min(i + 1, slides.length - 1)),
                  disabled: activeSlideIdx === slides.length - 1,
                  className: "w-12 h-12 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors duration-150 disabled:opacity-30",
                  "data-ocid": "presentations.presenter.next",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 24 })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-white/30 text-xs", children: "Arrow keys to navigate • N for notes • [ for thumbnails • Esc to exit" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                position: "absolute",
                bottom: 0,
                left: showThumbnails ? 80 : 0,
                right: 0,
                height: 80,
                overflow: "hidden",
                opacity: showNotes ? 1 : 0,
                pointerEvents: showNotes ? "auto" : "none",
                visibility: showNotes ? "visible" : "hidden",
                transition: "opacity 0.2s ease",
                background: "rgba(0,0,0,0.75)",
                display: "flex",
                alignItems: "flex-start",
                padding: "10px 16px",
                gap: 8
              },
              "data-ocid": "presentations.presenter.notes_bar",
              children: showNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      fontSize: 10,
                      color: "rgba(255,255,255,0.4)",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      flexShrink: 0,
                      paddingTop: 2
                    },
                    children: "Notes"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    style: {
                      fontSize: 13,
                      color: "rgba(255,255,255,0.8)",
                      lineHeight: 1.5,
                      margin: 0,
                      flex: 1,
                      overflow: "hidden",
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical"
                    },
                    children: (activeSlide == null ? void 0 : activeSlide.notes) || /* @__PURE__ */ jsxRuntimeExports.jsx("em", { style: { opacity: 0.4 }, children: "No presenter notes for this slide." })
                  }
                )
              ] })
            }
          )
        ]
      }
    );
  }
  if (openPres) {
    const activeBg = slideBg(activeSlide, openPres);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "h-full flex flex-col",
        style: { opacity: 1, transition: "opacity 0.2s ease" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-5 py-3 border-b border-border bg-card flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: closePresHandler,
                className: "flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-150",
                "data-ocid": "presentations.slides.back_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 14 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Presentations" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: "/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-5 h-5 rounded flex items-center justify-center flex-shrink-0",
                  style: { background: openPres.gradient },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Presentation, { size: 10, className: "text-white" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[14px] text-foreground truncate", children: openPres.title })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SaveIndicator, { status: saveStatus }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[12px] text-muted-foreground flex-shrink-0", children: [
              slides.length,
              " slide",
              slides.length !== 1 ? "s" : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setPresenterMode(true),
                className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium border border-border text-foreground transition-colors duration-150 flex-shrink-0 hover:bg-muted",
                "data-ocid": "presentations.present.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Maximize2, { size: 12 }),
                  "Present"
                ]
              }
            ),
            canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: addSlide,
                className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium text-primary-foreground flex-shrink-0 transition-colors duration-150 hover:opacity-90 bg-primary",
                "data-ocid": "presentations.add_slide.button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
                  "Add Slide"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 min-h-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-32 lg:w-48 flex-shrink-0 border-r border-border overflow-y-auto bg-muted/30 hidden md:block", children: slides.map((slide, idx) => {
              const isActive = idx === activeSlideIdx;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  draggable: canEdit,
                  onDragStart: () => canEdit && handleDragStart(idx),
                  onDragOver: (e) => canEdit && handleDragOver(e, idx),
                  onDrop: () => canEdit && handleDrop(idx),
                  onDragEnd: handleDragEnd,
                  onMouseEnter: () => setHoveredSlideIdx(idx),
                  onMouseLeave: () => setHoveredSlideIdx(null),
                  className: "p-2 flex flex-col gap-1 cursor-pointer relative group",
                  style: {
                    // Active slide: left accent bar via borderLeft
                    borderLeft: isActive ? `3px solid ${SLIDE_SELECTED_COLOR}` : "3px solid transparent",
                    background: dragOverIdx === idx ? SLIDE_DRAG_OVER_BG : isActive ? SLIDE_ACTIVE_BG : "transparent",
                    opacity: dragSrcIdx.current === idx ? 0.5 : 1,
                    transition: "opacity 0.15s ease, background 0.15s ease"
                  },
                  "data-ocid": `presentations.slide.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => setActiveSlideIdx(idx),
                        onKeyDown: (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveSlideIdx(idx);
                          }
                        },
                        "aria-label": `Select slide ${idx + 1}: ${slide.title}`,
                        "aria-pressed": isActive,
                        className: "w-full rounded overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-left",
                        style: {
                          aspectRatio: "16/9",
                          background: slideBg(slide, openPres),
                          position: "relative"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "absolute inset-0 flex flex-col justify-end p-1.5",
                              style: { background: "rgba(0,0,0,0.12)" },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "p",
                                {
                                  className: "text-white font-semibold line-clamp-1",
                                  style: { fontSize: "7px" },
                                  children: slide.title
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "absolute top-1 right-1 text-white/70",
                              style: { fontSize: "6px" },
                              children: idx + 1
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground text-center truncate w-full", children: [
                      idx + 1,
                      ". ",
                      slide.title
                    ] }),
                    canEdit && slides.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: (e) => {
                          e.stopPropagation();
                          deleteSlide(idx);
                        },
                        className: "absolute top-2 left-2 w-5 h-5 rounded flex items-center justify-center bg-card text-destructive hover:opacity-80 transition-opacity duration-150",
                        style: { opacity: hoveredSlideIdx === idx ? 1 : 0 },
                        title: "Delete slide",
                        "aria-label": `Delete slide ${idx + 1}`,
                        "data-ocid": `presentations.slide.delete_button.${idx + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 10 })
                      }
                    )
                  ]
                },
                slide.id
              );
            }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col min-w-0 bg-background", children: [
              !canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pt-4 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ReadOnlyBanner, {}) }),
              activeSlide ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col p-6 min-h-0 overflow-y-auto", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    value: activeSlide.title,
                    onChange: (e) => updateSlideField("title", e.target.value),
                    readOnly: !canEdit,
                    placeholder: "Slide title",
                    className: "font-bold text-[22px] text-foreground bg-transparent outline-none border-b border-border pb-3 mb-4 w-full focus-visible:ring-0",
                    "data-ocid": "presentations.slide.title_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center gap-0.5 mb-2 p-1 rounded-lg border border-border bg-card flex-shrink-0",
                    style: {
                      opacity: canEdit ? 1 : 0.35,
                      pointerEvents: canEdit ? "auto" : "none"
                    },
                    "data-ocid": "presentations.formatting.toolbar",
                    children: [
                      [
                        {
                          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bold, { size: 13 }),
                          type: "bold",
                          title: "Bold (**text**)"
                        },
                        {
                          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Italic, { size: 13 }),
                          type: "italic",
                          title: "Italic (*text*)"
                        },
                        {
                          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(List, { size: 13 }),
                          type: "bullet",
                          title: "Bullet list (• )"
                        },
                        {
                          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ListOrdered, { size: 13 }),
                          type: "numbered",
                          title: "Numbered list (1.)"
                        },
                        {
                          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heading1, { size: 13 }),
                          type: "heading",
                          title: "Heading (# )"
                        },
                        {
                          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 13 }),
                          type: "divider",
                          title: "Divider (---)"
                        }
                      ].map(({ icon, type, title }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          title,
                          "aria-label": title,
                          onMouseDown: (e) => {
                            e.preventDefault();
                            applyFormat(type);
                          },
                          className: "w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none",
                          "data-ocid": `presentations.format.${type}`,
                          children: icon
                        },
                        type
                      )),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-1 pl-1 border-l border-border text-[10px] text-muted-foreground/50 leading-none py-1 select-none", children: "**bold** *italic* # heading • bullet" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    ref: bodyTextareaRef,
                    value: activeSlide.body,
                    onChange: (e) => updateSlideField("body", e.target.value),
                    readOnly: !canEdit,
                    placeholder: canEdit ? "Add content to this slide… (supports **bold**, *italic*, # heading, • bullet)" : "",
                    className: "text-[14px] text-foreground leading-relaxed bg-transparent outline-none resize-none min-h-[120px] focus-visible:ring-0",
                    rows: 6,
                    "data-ocid": "presentations.slide.body_textarea"
                  }
                ),
                activeSlide.body.trim() && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-2", children: "Preview" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl p-4 overflow-hidden",
                      style: {
                        background: slideBg(activeSlide, openPres),
                        minHeight: "80px"
                      },
                      "data-ocid": "presentations.slide.preview",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-bold mb-2 text-sm", children: activeSlide.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm", children: renderMarkdown(activeSlide.body) })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 mt-4 pt-4 border-t border-border", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "presenter-notes",
                      className: "block text-xs text-muted-foreground font-medium uppercase tracking-wide mb-1.5",
                      children: "Presenter Notes"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "textarea",
                    {
                      id: "presenter-notes",
                      value: activeSlide.notes,
                      onChange: (e) => updateSlideField("notes", e.target.value),
                      readOnly: !canEdit,
                      placeholder: "Add presenter notes…",
                      rows: 3,
                      className: "w-full text-[13px] text-muted-foreground leading-relaxed bg-muted/30 border border-border rounded-lg px-3 py-2 outline-none resize-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary",
                      style: { minHeight: 68 },
                      "data-ocid": "presentations.slide.notes_textarea"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 mt-4 pt-4 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: "Background" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        title: "Default gradient",
                        onClick: () => updateSlideField("bgColor", null),
                        className: "w-5 h-5 rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        style: {
                          background: openPres.gradient,
                          // ring-2 ring-primary ring-offset-1 when selected
                          outline: activeSlide.bgColor === null ? `2px solid ${SLIDE_SELECTED_COLOR}` : "2px solid transparent",
                          outlineOffset: "2px"
                        },
                        "data-ocid": "presentations.bg.default"
                      }
                    ),
                    BG_SWATCHES.map((sw) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        title: sw.label,
                        onClick: () => updateSlideField("bgColor", sw.color),
                        className: "w-5 h-5 rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        style: {
                          background: sw.color,
                          // ring-2 ring-primary ring-offset-1 when selected
                          outline: activeSlide.bgColor === sw.color ? `2px solid ${SLIDE_SELECTED_COLOR}` : "2px solid transparent",
                          outlineOffset: "2px"
                        },
                        "data-ocid": `presentations.bg.swatch.${sw.label.toLowerCase()}`
                      },
                      sw.label
                    )),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          title: "Custom color",
                          onClick: () => setCustomColorOpen((v) => !v),
                          className: "w-5 h-5 rounded border-2 border-dashed border-border flex items-center justify-center text-muted-foreground hover:border-primary transition-colors duration-150",
                          style: { fontSize: 8 },
                          "data-ocid": "presentations.bg.custom_trigger",
                          children: "+"
                        }
                      ),
                      customColorOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          type: "color",
                          defaultValue: "#6366f1",
                          onChange: (e) => updateSlideField("bgColor", e.target.value),
                          className: "absolute left-0 top-7 z-10",
                          style: {
                            width: 40,
                            height: 28,
                            opacity: 1,
                            border: "none",
                            padding: 0,
                            cursor: "pointer"
                          },
                          "data-ocid": "presentations.bg.custom_input"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-6 h-4 rounded ml-1 flex-shrink-0",
                      style: { background: activeBg },
                      title: "Current background"
                    }
                  )
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 pt-3 border-t border-border mt-4 flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground", children: [
                    "Slide ",
                    activeSlideIdx + 1,
                    " of ",
                    slides.length
                  ] }),
                  canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground/50", children: "Drag slides in the panel to reorder" })
                ] })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-muted-foreground", children: "Select a slide" }) })
            ] })
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-end px-6 py-2 border-b border-border flex-shrink-0",
        style: { minHeight: "44px" },
        children: canEdit && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "h-8 px-3 text-[13px] font-medium gap-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90",
            onClick: createPresentation,
            "data-ocid": "presentations.new.primary_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }),
              "New Presentation"
            ]
          }
        )
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(PresentationsSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6", children: [
      !canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(ReadOnlyBanner, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [
        presentations.map((pres, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => openPresHandler(pres),
            className: "bg-card rounded-xl border border-border overflow-hidden hover:shadow-sm transition-shadow duration-150 cursor-pointer text-left w-full",
            "data-ocid": `presentations.pres.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-28 flex items-center justify-center",
                  style: { background: pres.gradient },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Presentation, { size: 28, className: "text-white/70" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-[13px] text-foreground mb-2 line-clamp-2", children: pres.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 mb-2", children: pres.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground",
                    children: tag
                  },
                  tag
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[11px] text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 10 }),
                    " ",
                    pres.updatedAt
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    pres.slides.length,
                    " slides"
                  ] })
                ] })
              ] })
            ]
          },
          pres.id
        )),
        canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: createPresentation,
            className: "flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border p-4 hover:border-primary/50 hover:bg-accent transition-colors duration-150 min-h-[180px]",
            "data-ocid": "presentations.new.secondary_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 20, className: "text-muted-foreground mb-2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] text-muted-foreground", children: "New Presentation" })
            ]
          }
        )
      ] })
    ] }) })
  ] });
}
const PresentationsPage_default = reactExports.memo(PresentationsPage);
export {
  PresentationsPage_default as default
};
