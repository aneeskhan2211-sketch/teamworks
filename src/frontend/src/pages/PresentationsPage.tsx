import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Bold,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heading1,
  Italic,
  List,
  ListOrdered,
  Maximize2,
  Minus,
  Plus,
  Presentation,
  Trash2,
  X,
} from "lucide-react";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import type { Presentation as BackendPresentation, Slide } from "../backend.d";
import { SaveIndicator } from "../components/SaveIndicator";
import { useToast } from "../components/Toast";
import { ReadOnlyBanner, useEffectiveRole } from "../context/RoleContext";
import { useWorkspace } from "../context/WorkspaceContext";
import { useBackend } from "../hooks/useBackend";
import {
  APP_COLORS,
  SLIDE_ACTIVE_BG,
  SLIDE_BG_SWATCHES,
  SLIDE_DRAG_OVER_BG,
  SLIDE_SELECTED_COLOR,
  STATIC_BG_DARK,
} from "../utils/appColors";
import { toastMessage } from "../utils/errorHelpers";

export type { Slide };

// ─── Extended slide type with local-only fields ────────────────────────────────

type SlideExt = Slide & {
  notes: string;
  bgColor: string | null;
};

type PresGradient = {
  gradient: string;
  tags: string[];
  updatedAtISO: string;
};

type PresMeta = BackendPresentation & PresGradient;

// ─── Constants ─────────────────────────────────────────────────────────────────

const GRADIENTS: Record<string, string> = {
  "Investor Update \u2014 April 2026": `linear-gradient(135deg, ${APP_COLORS.presentations}, ${APP_COLORS.tasks})`,
  "Product Vision 2026": `linear-gradient(135deg, ${APP_COLORS.chat}, ${APP_COLORS.projects})`,
  "Design System Overview": `linear-gradient(135deg, ${APP_COLORS.calendar}, ${APP_COLORS.documents})`,
};

const DEFAULT_GRADIENT = `linear-gradient(135deg, ${APP_COLORS.chat}, ${APP_COLORS.projects})`;

// Slide background swatches — imported from appColors
const BG_SWATCHES = SLIDE_BG_SWATCHES;

// ─── Seed data ─────────────────────────────────────────────────────────────────

const SEED_PRESENTATIONS: PresMeta[] = [
  {
    id: "pres-1",
    projectId: "",
    title: "Investor Update \u2014 April 2026",
    slides: [
      {
        id: "s1",
        title: "Q2 2026 Highlights",
        body: "**Monthly Active Users** grew *24% QoQ* to 4,820\n• Revenue up 18% — ARR now at $1.2M\n• Closed seed round extension of $500K\n• Launched Internet Identity auth for zero-friction sign-in",
      },
      {
        id: "s2",
        title: "Product Milestones",
        body: "• Shipped 7-app workspace suite\n• Role-based access control live across all apps\n• Sub-100ms load times via ICP edge nodes\n• 99.8% uptime — fully on-chain infrastructure",
      },
      {
        id: "s3",
        title: "Q3 Roadmap & Ask",
        body: "# The Ask\n• Mobile companion apps (iOS + Android) — Q3 target\n• AI-assisted drafting integrated across Docs and Notes\n• Enterprise SSO for teams > 10\n• Seeking **$2M Series A** to accelerate growth",
      },
    ],
    updatedAt: "4 days ago",
    updatedAtISO: "2026-04-01T13:00:00Z",
    gradient: `linear-gradient(135deg, ${APP_COLORS.presentations}, ${APP_COLORS.tasks})`,
    tags: ["investor", "q2"],
  },
  {
    id: "pres-2",
    projectId: "",
    title: "Product Vision 2026",
    slides: [
      {
        id: "s1",
        title: "The Problem We Solve",
        body: "Teams today juggle 5–8 disconnected SaaS tools...\n---\n*Every tool switch costs 23 minutes of focus time.*",
      },
      {
        id: "s2",
        title: "Our Vision",
        body: "A **single workspace** that replaces Google Workspace, Notion, Linear, and Slack for teams of 1–10.",
      },
    ],
    updatedAt: "1 week ago",
    updatedAtISO: "2026-03-29T09:00:00Z",
    gradient: `linear-gradient(135deg, ${APP_COLORS.chat}, ${APP_COLORS.projects})`,
    tags: ["product", "vision"],
  },
  {
    id: "pres-3",
    projectId: "",
    title: "Design System Overview",
    slides: [
      {
        id: "s1",
        title: "Design Principles",
        body: "1. Dense but breathable\n2. Keyboard-first\n3. Consistent hierarchy\n4. Motion with purpose",
      },
      {
        id: "s2",
        title: "Color System",
        body: "Built on **OKLCH** — perceptually uniform, easy to reason about lightness.\n---\n*Every color token is purposeful.*",
      },
    ],
    updatedAt: "2 weeks ago",
    updatedAtISO: "2026-03-22T11:00:00Z",
    gradient: `linear-gradient(135deg, ${APP_COLORS.calendar}, ${APP_COLORS.documents})`,
    tags: ["design", "system"],
  },
];

// ─── Markdown renderer ─────────────────────────────────────────────────────────

function renderMarkdown(text: string): React.ReactNode[] {
  const lines = text.split("\n");
  const nodes: React.ReactNode[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.trim() === "---") {
      nodes.push(<hr key={`hr-${i}`} className="border-white/30 my-3" />);
      continue;
    }

    if (line.startsWith("# ")) {
      nodes.push(
        <h2
          key={`h-${i}`}
          className="text-white text-2xl font-bold mb-2 leading-tight"
        >
          {inlineMarkdown(line.slice(2))}
        </h2>,
      );
      continue;
    }

    // Bullet list item
    if (line.startsWith("• ") || line.startsWith("- ")) {
      nodes.push(
        <div
          key={`li-${i}`}
          className="flex gap-2 text-white/85 text-lg leading-relaxed mb-1"
        >
          <span className="flex-shrink-0 mt-1">•</span>
          <span>{inlineMarkdown(line.slice(2))}</span>
        </div>,
      );
      continue;
    }

    // Numbered list
    const numberedMatch = line.match(/^(\d+)\. (.+)/);
    if (numberedMatch) {
      nodes.push(
        <div
          key={`nl-${i}`}
          className="flex gap-2 text-white/85 text-lg leading-relaxed mb-1"
        >
          <span className="flex-shrink-0 font-medium mt-1">
            {numberedMatch[1]}.
          </span>
          <span>{inlineMarkdown(numberedMatch[2])}</span>
        </div>,
      );
      continue;
    }

    if (line.trim() === "") {
      nodes.push(<div key={`br-${i}`} className="h-2" />);
      continue;
    }

    nodes.push(
      <p key={`p-${i}`} className="text-white/85 text-lg leading-relaxed mb-1">
        {inlineMarkdown(line)}
      </p>,
    );
  }

  return nodes;
}

function inlineMarkdown(text: string): React.ReactNode {
  // Process **bold** and *italic*
  const parts: React.ReactNode[] = [];
  const pattern = /(\*\*(.+?)\*\*|\*(.+?)\*)/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  for (match = pattern.exec(text); match !== null; match = pattern.exec(text)) {
    if (match.index > lastIdx) {
      parts.push(text.slice(lastIdx, match.index));
    }
    if (match[0].startsWith("**")) {
      parts.push(
        <strong key={`b-${match.index}`} className="font-bold text-white">
          {match[2]}
        </strong>,
      );
    } else {
      parts.push(
        <em key={`i-${match.index}`} className="italic">
          {match[3]}
        </em>,
      );
    }
    lastIdx = match.index + match[0].length;
  }
  if (lastIdx < text.length) {
    parts.push(text.slice(lastIdx));
  }
  return parts.length === 1 ? parts[0] : <>{parts}</>;
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function PresentationsSkeleton() {
  return (
    <div className="px-6 py-6 space-y-2">
      {["pr1", "pr2", "pr3"].map((k) => (
        <div
          key={k}
          className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card"
        >
          <div className="w-12 h-10 rounded-lg bg-muted animate-pulse flex-shrink-0" />
          <div className="flex-1">
            <div className="h-3 w-48 rounded bg-muted animate-pulse mb-1.5" />
            <div className="h-3 w-24 rounded bg-muted animate-pulse opacity-60" />
          </div>
          <div className="h-6 w-16 rounded bg-muted animate-pulse" />
        </div>
      ))}
    </div>
  );
}

// ─── Formatting toolbar helpers ────────────────────────────────────────────────

function insertAtCursor(
  el: HTMLTextAreaElement,
  before: string,
  after: string,
  linePrefix?: string,
): string {
  const { selectionStart, selectionEnd, value } = el;
  const selected = value.slice(selectionStart, selectionEnd);

  if (linePrefix !== undefined) {
    // Line-level prefix: insert at start of current line
    const lineStart = value.lastIndexOf("\n", selectionStart - 1) + 1;
    const line = value.slice(lineStart, selectionEnd);
    const newVal =
      value.slice(0, lineStart) + linePrefix + line + value.slice(selectionEnd);
    return newVal;
  }

  if (before && after) {
    // Wrap selection
    return (
      value.slice(0, selectionStart) +
      before +
      selected +
      after +
      value.slice(selectionEnd)
    );
  }

  // Insert at cursor
  return value.slice(0, selectionStart) + before + value.slice(selectionEnd);
}

// ─── Main component ────────────────────────────────────────────────────────────

function PresentationsPage() {
  const { canEdit } = useEffectiveRole();
  const { backend: actor, isFetching } = useBackend();
  const { activeProjectId } = useWorkspace();
  const toast = useToast();
  const [presentations, setPresentations] = useState<PresMeta[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">(
    "idle",
  );
  const [openPres, setOpenPres] = useState<PresMeta | null>(null);
  const [slides, setSlides] = useState<SlideExt[]>([]);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [presenterMode, setPresenterMode] = useState(false);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);
  const [hoveredSlideIdx, setHoveredSlideIdx] = useState<number | null>(null);
  const [showNotes, setShowNotes] = useState(false);
  const [showThumbnails, setShowThumbnails] = useState(true);
  const [customColorOpen, setCustomColorOpen] = useState(false);
  const dragSrcIdx = useRef<number | null>(null);
  const bodyTextareaRef = useRef<HTMLTextAreaElement>(null);

  // ─── Load presentations ───────────────────────────────────────────────────

  useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const result = await actor!.getPresentations();
        if (!cancelled) {
          const enriched: PresMeta[] = result.map((p) => ({
            ...p,
            gradient: GRADIENTS[p.title] ?? DEFAULT_GRADIENT,
            tags: (p as unknown as PresMeta).tags ?? [],
            updatedAtISO: p.updatedAt,
          }));
          setPresentations(enriched.length > 0 ? enriched : SEED_PRESENTATIONS);
          setIsLoading(false);
        }
      } catch (err) {
        toast.error(toastMessage(err, "load presentations"), {
          category: "polling-presentations",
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

  // ─── Slide helpers ────────────────────────────────────────────────────────

  function toSlideExt(s: Slide): SlideExt {
    return { ...s, notes: "", bgColor: null };
  }

  const createPresentation = async () => {
    if (!canEdit || !actor) return;
    const now = new Date().toISOString();
    const newSlide: SlideExt = {
      id: `slide-${Date.now()}`,
      title: "Slide 1",
      body: "",
      notes: "",
      bgColor: null,
    };
    const newPres: PresMeta = {
      id: `pres-${Date.now()}`,
      projectId: activeProjectId ?? "",
      title: "Untitled Presentation",
      slides: [newSlide],
      updatedAt: now,
      updatedAtISO: now,
      gradient: DEFAULT_GRADIENT,
      tags: [],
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
          body: s.body,
        })),
        updatedAt: newPres.updatedAt,
      });
    } catch (err) {
      toast.error(toastMessage(err, "create presentation"));
    }
  };

  const openPresHandler = (pres: PresMeta) => {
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
        const updated: BackendPresentation = {
          id: openPres.id,
          projectId: openPres.projectId,
          title: openPres.title,
          slides: slides.map((s) => ({
            id: s.id,
            title: s.title,
            body: s.body,
            ...(s.notes ? { presenterNotes: s.notes } : {}),
          })),
          updatedAt: new Date().toISOString(),
        };
        setPresentations((prev) =>
          prev.map((p) =>
            p.id === openPres.id
              ? { ...p, slides: updated.slides, updatedAt: updated.updatedAt }
              : p,
          ),
        );
        await actor.updatePresentation(updated);
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 1000);
      } catch (err) {
        toast.error(toastMessage(err, "save presentation"));
        setSaveStatus("idle");
      }
    }
    setOpenPres(null);
    setPresenterMode(false);
  };

  const updateSlides = useCallback(
    (updated: SlideExt[]) => {
      setSlides(updated);
      if (openPres) {
        setPresentations((prev) =>
          prev.map((p) =>
            p.id === openPres.id ? { ...p, slides: updated } : p,
          ),
        );
      }
    },
    [openPres],
  );

  const addSlide = () => {
    const newSlide: SlideExt = {
      id: `slide-${Date.now()}`,
      title: "New Slide",
      body: "",
      notes: "",
      bgColor: null,
    };
    const updated = [...slides, newSlide];
    updateSlides(updated);
    setActiveSlideIdx(slides.length);
  };

  const deleteSlide = (idx: number) => {
    if (slides.length <= 1) return;
    const updated = slides.filter((_, i) => i !== idx);
    updateSlides(updated);
    setActiveSlideIdx(idx >= updated.length ? updated.length - 1 : idx);
  };

  const updateSlideField = <K extends keyof SlideExt>(
    key: K,
    val: SlideExt[K],
  ) => {
    const updated = slides.map((s, i) =>
      i === activeSlideIdx ? { ...s, [key]: val } : s,
    );
    updateSlides(updated);
  };

  // ─── Drag-drop ────────────────────────────────────────────────────────────

  const handleDragStart = (idx: number) => {
    dragSrcIdx.current = idx;
  };
  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    setDragOverIdx(idx);
  };
  const handleDrop = (targetIdx: number) => {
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

  // ─── Presenter mode keyboard ──────────────────────────────────────────────

  useEffect(() => {
    if (!presenterMode) return;
    const handler = (e: KeyboardEvent) => {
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

  // ─── Formatting toolbar action ────────────────────────────────────────────

  const applyFormat = (
    type: "bold" | "italic" | "bullet" | "numbered" | "heading" | "divider",
  ) => {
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
        const atNewLine =
          selectionStart === 0 || value[selectionStart - 1] === "\n";
        newVal = `${value.slice(0, selectionStart)}${atNewLine ? "" : "\n"}---\n${value.slice(selectionStart)}`;
        break;
      }
    }
    updateSlideField("body", newVal);
    // Re-focus after update
    setTimeout(() => el.focus(), 0);
  };

  // ─── Slide background ─────────────────────────────────────────────────────

  const activeSlide = slides[activeSlideIdx];

  function slideBg(slide: SlideExt | null, pres: PresMeta): string {
    if (!slide) return pres.gradient;
    return slide.bgColor ?? pres.gradient;
  }

  // ─── Presenter mode ───────────────────────────────────────────────────────

  if (presenterMode && openPres) {
    const bg = slideBg(activeSlide, openPres);
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 100,
          background: STATIC_BG_DARK,
          display: "flex",
          // opacity fade for enter/exit
          transition: "opacity 0.2s ease",
          opacity: 1,
        }}
        data-ocid="presentations.presenter.overlay"
      >
        {/* Thumbnail strip */}
        <div
          style={{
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
            padding: "8px 4px",
          }}
        >
          {showThumbnails &&
            slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlideIdx(i)}
                style={{
                  width: 72,
                  aspectRatio: "16/9",
                  background: s.bgColor ?? openPres.gradient,
                  borderRadius: 4,
                  border:
                    i === activeSlideIdx
                      ? "2px solid white"
                      : "2px solid transparent",
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "flex-end",
                  padding: "2px 3px",
                  cursor: "pointer",
                  // Primary color for active, white for active, dimmed for others
                  opacity: i === activeSlideIdx ? 1 : 0.6,
                  transition: "opacity 0.15s ease",
                }}
                title={s.title}
                data-ocid={`presentations.presenter.thumb.${i + 1}`}
              >
                <span
                  style={{
                    fontSize: 6,
                    color: "white",
                    lineHeight: 1,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                    width: "100%",
                  }}
                >
                  {i + 1}. {s.title}
                </span>
              </button>
            ))}
        </div>

        {/* Main presenter area */}
        <div className="flex-1 flex flex-col items-center justify-center relative min-w-0">
          <button
            type="button"
            onClick={() => setPresenterMode(false)}
            className="absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors duration-150"
            aria-label="Exit presenter mode"
            data-ocid="presentations.presenter.close"
          >
            <X size={18} />
          </button>

          {/* Slide canvas */}
          <div
            className="w-full max-w-4xl rounded-2xl overflow-hidden"
            style={{ aspectRatio: "16/9", background: bg, maxHeight: "60vh" }}
          >
            <div
              className="w-full h-full flex flex-col justify-center p-12 relative"
              style={{ background: "rgba(0,0,0,0.15)" }}
            >
              {activeSlide ? (
                <>
                  <h1 className="text-white text-3xl font-bold mb-6 leading-tight">
                    {activeSlide.title}
                  </h1>
                  <div className="flex flex-col">
                    {renderMarkdown(activeSlide.body)}
                  </div>
                </>
              ) : (
                <p className="text-white/50 text-center">No slides</p>
              )}
              <div className="absolute top-4 right-4 text-white/40 text-sm font-mono">
                {activeSlideIdx + 1} / {slides.length}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-6 mt-8">
            <button
              type="button"
              onClick={() => setActiveSlideIdx((i) => Math.max(i - 1, 0))}
              disabled={activeSlideIdx === 0}
              className="w-12 h-12 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors duration-150 disabled:opacity-30"
              data-ocid="presentations.presenter.prev"
            >
              <ChevronLeft size={24} />
            </button>
            {/* Progress dots: opacity-only — fixed width, no dimension animation */}
            <div className="flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={`dot-${slides[i]?.id ?? i}`}
                  type="button"
                  onClick={() => setActiveSlideIdx(i)}
                  className="rounded-full"
                  style={{
                    width: "8px",
                    height: "8px",
                    background: SLIDE_SELECTED_COLOR,
                    opacity: i === activeSlideIdx ? 1 : 0.3,
                    transition: "opacity 200ms ease",
                  }}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setActiveSlideIdx((i) => Math.min(i + 1, slides.length - 1))
              }
              disabled={activeSlideIdx === slides.length - 1}
              className="w-12 h-12 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors duration-150 disabled:opacity-30"
              data-ocid="presentations.presenter.next"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <p className="mt-3 text-white/30 text-xs">
            Arrow keys to navigate &bull; N for notes &bull; [ for thumbnails
            &bull; Esc to exit
          </p>
        </div>

        {/* Presenter notes bar — opacity-only reveal, fixed height reserved */}
        <div
          style={{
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
            gap: 8,
          }}
          data-ocid="presentations.presenter.notes_bar"
        >
          {showNotes && (
            <>
              <span
                style={{
                  fontSize: 10,
                  color: "rgba(255,255,255,0.4)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  flexShrink: 0,
                  paddingTop: 2,
                }}
              >
                Notes
              </span>
              <p
                style={{
                  fontSize: 13,
                  color: "rgba(255,255,255,0.8)",
                  lineHeight: 1.5,
                  margin: 0,
                  flex: 1,
                  overflow: "hidden",
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {activeSlide?.notes || (
                  <em style={{ opacity: 0.4 }}>
                    No presenter notes for this slide.
                  </em>
                )}
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  // ─── Editor view ──────────────────────────────────────────────────────────

  if (openPres) {
    const activeBg = slideBg(activeSlide, openPres);

    return (
      <div
        className="h-full flex flex-col"
        style={{ opacity: 1, transition: "opacity 0.2s ease" }}
      >
        {/* Editor header */}
        <div className="flex items-center gap-3 px-5 py-3 border-b border-border bg-card flex-shrink-0">
          <button
            type="button"
            onClick={closePresHandler}
            className="flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-150"
            data-ocid="presentations.slides.back_button"
          >
            <ArrowLeft size={14} />
            <span>Presentations</span>
          </button>
          <span className="text-muted-foreground/40">/</span>
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <div
              className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0"
              style={{ background: openPres.gradient }}
            >
              <Presentation size={10} className="text-white" />
            </div>
            <span className="font-semibold text-[14px] text-foreground truncate">
              {openPres.title}
            </span>
          </div>
          <SaveIndicator status={saveStatus} />
          <span className="text-[12px] text-muted-foreground flex-shrink-0">
            {slides.length} slide{slides.length !== 1 ? "s" : ""}
          </span>
          <button
            type="button"
            onClick={() => setPresenterMode(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium border border-border text-foreground transition-colors duration-150 flex-shrink-0 hover:bg-muted"
            data-ocid="presentations.present.button"
          >
            <Maximize2 size={12} />
            Present
          </button>
          {canEdit && (
            <button
              type="button"
              onClick={addSlide}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium text-primary-foreground flex-shrink-0 transition-colors duration-150 hover:opacity-90 bg-primary"
              data-ocid="presentations.add_slide.button"
            >
              <Plus size={12} />
              Add Slide
            </button>
          )}
        </div>

        <div className="flex flex-1 min-h-0">
          {/* Slide thumbnail panel — w-32 on tablet, w-48 on large screens */}
          <div className="w-32 lg:w-48 flex-shrink-0 border-r border-border overflow-y-auto bg-muted/30 hidden md:block">
            {slides.map((slide, idx) => {
              const isActive = idx === activeSlideIdx;
              return (
                <div
                  key={slide.id}
                  draggable={canEdit}
                  onDragStart={() => canEdit && handleDragStart(idx)}
                  onDragOver={(e) => canEdit && handleDragOver(e, idx)}
                  onDrop={() => canEdit && handleDrop(idx)}
                  onDragEnd={handleDragEnd}
                  onMouseEnter={() => setHoveredSlideIdx(idx)}
                  onMouseLeave={() => setHoveredSlideIdx(null)}
                  className="p-2 flex flex-col gap-1 cursor-pointer relative group"
                  style={{
                    // Active slide: left accent bar via borderLeft
                    borderLeft: isActive
                      ? `3px solid ${SLIDE_SELECTED_COLOR}`
                      : "3px solid transparent",
                    background:
                      dragOverIdx === idx
                        ? SLIDE_DRAG_OVER_BG
                        : isActive
                          ? SLIDE_ACTIVE_BG
                          : "transparent",
                    opacity: dragSrcIdx.current === idx ? 0.5 : 1,
                    transition: "opacity 0.15s ease, background 0.15s ease",
                  }}
                  data-ocid={`presentations.slide.item.${idx + 1}`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveSlideIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveSlideIdx(idx);
                      }
                    }}
                    aria-label={`Select slide ${idx + 1}: ${slide.title}`}
                    aria-pressed={isActive}
                    className="w-full rounded overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-left"
                    style={{
                      aspectRatio: "16/9",
                      background: slideBg(slide, openPres),
                      position: "relative",
                    }}
                  >
                    <div
                      className="absolute inset-0 flex flex-col justify-end p-1.5"
                      style={{ background: "rgba(0,0,0,0.12)" }}
                    >
                      <p
                        className="text-white font-semibold line-clamp-1"
                        style={{ fontSize: "7px" }}
                      >
                        {slide.title}
                      </p>
                    </div>
                    <div
                      className="absolute top-1 right-1 text-white/70"
                      style={{ fontSize: "6px" }}
                    >
                      {idx + 1}
                    </div>
                  </button>
                  {/* Slide number/title below thumbnail */}
                  <span className="text-xs text-muted-foreground text-center truncate w-full">
                    {idx + 1}. {slide.title}
                  </span>

                  {canEdit && slides.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteSlide(idx);
                      }}
                      className="absolute top-2 left-2 w-5 h-5 rounded flex items-center justify-center bg-card text-destructive hover:opacity-80 transition-opacity duration-150"
                      style={{ opacity: hoveredSlideIdx === idx ? 1 : 0 }}
                      title="Delete slide"
                      aria-label={`Delete slide ${idx + 1}`}
                      data-ocid={`presentations.slide.delete_button.${idx + 1}`}
                    >
                      <Trash2 size={10} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Main slide editor */}
          <div className="flex-1 flex flex-col min-w-0 bg-background">
            {!canEdit && (
              <div className="px-6 pt-4 flex-shrink-0">
                <ReadOnlyBanner />
              </div>
            )}
            {activeSlide ? (
              <div className="flex-1 flex flex-col p-6 min-h-0 overflow-y-auto">
                {/* Slide title */}
                <input
                  value={activeSlide.title}
                  onChange={(e) => updateSlideField("title", e.target.value)}
                  readOnly={!canEdit}
                  placeholder="Slide title"
                  className="font-bold text-[22px] text-foreground bg-transparent outline-none border-b border-border pb-3 mb-4 w-full focus-visible:ring-0"
                  data-ocid="presentations.slide.title_input"
                />

                {/* Formatting toolbar — always visible, height reserved */}
                <div
                  className="flex items-center gap-0.5 mb-2 p-1 rounded-lg border border-border bg-card flex-shrink-0"
                  style={{
                    opacity: canEdit ? 1 : 0.35,
                    pointerEvents: canEdit ? "auto" : "none",
                  }}
                  data-ocid="presentations.formatting.toolbar"
                >
                  {[
                    {
                      icon: <Bold size={13} />,
                      type: "bold" as const,
                      title: "Bold (**text**)",
                    },
                    {
                      icon: <Italic size={13} />,
                      type: "italic" as const,
                      title: "Italic (*text*)",
                    },
                    {
                      icon: <List size={13} />,
                      type: "bullet" as const,
                      title: "Bullet list (• )",
                    },
                    {
                      icon: <ListOrdered size={13} />,
                      type: "numbered" as const,
                      title: "Numbered list (1.)",
                    },
                    {
                      icon: <Heading1 size={13} />,
                      type: "heading" as const,
                      title: "Heading (# )",
                    },
                    {
                      icon: <Minus size={13} />,
                      type: "divider" as const,
                      title: "Divider (---)",
                    },
                  ].map(({ icon, type, title }) => (
                    <button
                      key={type}
                      type="button"
                      title={title}
                      aria-label={title}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        applyFormat(type);
                      }}
                      className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                      data-ocid={`presentations.format.${type}`}
                    >
                      {icon}
                    </button>
                  ))}
                  <div className="ml-1 pl-1 border-l border-border text-[10px] text-muted-foreground/50 leading-none py-1 select-none">
                    **bold** *italic* # heading • bullet
                  </div>
                </div>

                {/* Slide body */}
                <textarea
                  ref={bodyTextareaRef}
                  value={activeSlide.body}
                  onChange={(e) => updateSlideField("body", e.target.value)}
                  readOnly={!canEdit}
                  placeholder={
                    canEdit
                      ? "Add content to this slide… (supports **bold**, *italic*, # heading, • bullet)"
                      : ""
                  }
                  className="text-[14px] text-foreground leading-relaxed bg-transparent outline-none resize-none min-h-[120px] focus-visible:ring-0"
                  rows={6}
                  data-ocid="presentations.slide.body_textarea"
                />

                {/* Markdown preview — always rendered with reserved min-height */}
                {activeSlide.body.trim() && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Preview
                    </div>
                    <div
                      className="rounded-xl p-4 overflow-hidden"
                      style={{
                        background: slideBg(activeSlide, openPres),
                        minHeight: "80px",
                      }}
                      data-ocid="presentations.slide.preview"
                    >
                      <p className="text-white font-bold mb-2 text-sm">
                        {activeSlide.title}
                      </p>
                      <div className="text-sm">
                        {renderMarkdown(activeSlide.body)}
                      </div>
                    </div>
                  </div>
                )}

                {/* Presenter notes — always rendered, height reserved */}
                <div className="flex-shrink-0 mt-4 pt-4 border-t border-border">
                  <label
                    htmlFor="presenter-notes"
                    className="block text-xs text-muted-foreground font-medium uppercase tracking-wide mb-1.5"
                  >
                    Presenter Notes
                  </label>
                  <textarea
                    id="presenter-notes"
                    value={activeSlide.notes}
                    onChange={(e) => updateSlideField("notes", e.target.value)}
                    readOnly={!canEdit}
                    placeholder="Add presenter notes…"
                    rows={3}
                    className="w-full text-[13px] text-muted-foreground leading-relaxed bg-muted/30 border border-border rounded-lg px-3 py-2 outline-none resize-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary"
                    style={{ minHeight: 68 }}
                    data-ocid="presentations.slide.notes_textarea"
                  />
                </div>

                {/* Per-slide background picker */}
                <div className="flex-shrink-0 mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                      Background
                    </span>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {/* Default/gradient option */}
                      <button
                        type="button"
                        title="Default gradient"
                        onClick={() => updateSlideField("bgColor", null)}
                        className="w-5 h-5 rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        style={{
                          background: openPres.gradient,
                          // ring-2 ring-primary ring-offset-1 when selected
                          outline:
                            activeSlide.bgColor === null
                              ? `2px solid ${SLIDE_SELECTED_COLOR}`
                              : "2px solid transparent",
                          outlineOffset: "2px",
                        }}
                        data-ocid="presentations.bg.default"
                      />
                      {BG_SWATCHES.map((sw) => (
                        <button
                          key={sw.label}
                          type="button"
                          title={sw.label}
                          onClick={() => updateSlideField("bgColor", sw.color)}
                          className="w-5 h-5 rounded transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          style={{
                            background: sw.color,
                            // ring-2 ring-primary ring-offset-1 when selected
                            outline:
                              activeSlide.bgColor === sw.color
                                ? `2px solid ${SLIDE_SELECTED_COLOR}`
                                : "2px solid transparent",
                            outlineOffset: "2px",
                          }}
                          data-ocid={`presentations.bg.swatch.${sw.label.toLowerCase()}`}
                        />
                      ))}
                      {/* Custom color */}
                      <div className="relative">
                        <button
                          type="button"
                          title="Custom color"
                          onClick={() => setCustomColorOpen((v) => !v)}
                          className="w-5 h-5 rounded border-2 border-dashed border-border flex items-center justify-center text-muted-foreground hover:border-primary transition-colors duration-150"
                          style={{ fontSize: 8 }}
                          data-ocid="presentations.bg.custom_trigger"
                        >
                          +
                        </button>
                        {customColorOpen && (
                          <input
                            type="color"
                            defaultValue="#6366f1"
                            onChange={(e) =>
                              updateSlideField("bgColor", e.target.value)
                            }
                            className="absolute left-0 top-7 z-10"
                            style={{
                              width: 40,
                              height: 28,
                              opacity: 1,
                              border: "none",
                              padding: 0,
                              cursor: "pointer",
                            }}
                            data-ocid="presentations.bg.custom_input"
                          />
                        )}
                      </div>
                    </div>
                    {/* Preview swatch of current slide bg */}
                    <div
                      className="w-6 h-4 rounded ml-1 flex-shrink-0"
                      style={{ background: activeBg }}
                      title="Current background"
                    />
                  </div>
                </div>

                {/* Footer */}
                <div className="flex-shrink-0 pt-3 border-t border-border mt-4 flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">
                    Slide {activeSlideIdx + 1} of {slides.length}
                  </span>
                  {canEdit && (
                    <span className="text-[10px] text-muted-foreground/50">
                      Drag slides in the panel to reorder
                    </span>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <p className="text-[13px] text-muted-foreground">
                  Select a slide
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ─── Presentations list ───────────────────────────────────────────────────

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Action bar — always reserve space to prevent layout shift */}
      <div
        className="flex items-center justify-end px-6 py-2 border-b border-border flex-shrink-0"
        style={{ minHeight: "44px" }}
      >
        {canEdit && !isLoading && (
          <Button
            className="h-8 px-3 text-[13px] font-medium gap-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={createPresentation}
            data-ocid="presentations.new.primary_button"
          >
            <Plus size={14} />
            New Presentation
          </Button>
        )}
      </div>

      {isLoading ? (
        <PresentationsSkeleton />
      ) : (
        <div className="flex-1 overflow-y-auto">
          <div className="px-6 py-6">
            {!canEdit && <ReadOnlyBanner />}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {presentations.map((pres, idx) => (
                <button
                  type="button"
                  key={pres.id}
                  onClick={() => openPresHandler(pres)}
                  className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-sm transition-shadow duration-150 cursor-pointer text-left w-full"
                  data-ocid={`presentations.pres.item.${idx + 1}`}
                >
                  <div
                    className="h-28 flex items-center justify-center"
                    style={{ background: pres.gradient }}
                  >
                    <Presentation size={28} className="text-white/70" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-[13px] text-foreground mb-2 line-clamp-2">
                      {pres.title}
                    </h3>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {pres.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock size={10} /> {pres.updatedAt}
                      </span>
                      <span>{pres.slides.length} slides</span>
                    </div>
                  </div>
                </button>
              ))}

              {canEdit && (
                <button
                  type="button"
                  onClick={createPresentation}
                  className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border p-4 hover:border-primary/50 hover:bg-accent transition-colors duration-150 min-h-[180px]"
                  data-ocid="presentations.new.secondary_button"
                >
                  <Plus size={20} className="text-muted-foreground mb-2" />
                  <span className="text-[12px] text-muted-foreground">
                    New Presentation
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default memo(PresentationsPage);
