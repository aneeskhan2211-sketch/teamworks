import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Copy,
  Pin,
  Plus,
  StickyNote,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Note as BackendNote } from "../backend.d";
import { BadgeChip } from "../components/BadgeChip";
import { EmptyState } from "../components/EmptyState";
import FilterTabs from "../components/FilterTabs";
import { SaveIndicator } from "../components/SaveIndicator";
import type { SaveStatus } from "../components/SaveIndicator";
import { useToast } from "../components/Toast";
import { ReadOnlyBanner, useEffectiveRole } from "../context/RoleContext";
import { useWorkspace } from "../context/WorkspaceContext";
import { useIsMobile } from "../hooks/use-mobile";
import { useBackend } from "../hooks/useBackend";
import {
  CATEGORY_COLORS,
  CATEGORY_FALLBACK,
  PIN_BG,
  PIN_COLOR,
  PIN_LABEL_COLOR,
} from "../utils/appColors";
import { toastMessage } from "../utils/errorHelpers";
import { sanitizeHtml } from "../utils/sanitize";

export type Note = BackendNote & { updatedAtISO: string };

const CATEGORY_FILTER_TABS = [
  "All",
  "General",
  "Meetings",
  "Decisions",
  "References",
  "Archived",
];

const NOTE_CATEGORIES = ["general", "meetings", "decisions", "references"];

// Pin accent color

function renderMarkdown(content: string): string {
  return content
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(
      /`([^`]+)`/g,
      "<code class='font-mono text-xs bg-muted rounded px-1'>$1</code>",
    )
    .replace(
      /^# (.*?)$/gm,
      "<h1 class='text-base font-semibold mb-2 mt-0'>$1</h1>",
    )
    .replace(
      /^## (.*?)$/gm,
      "<h2 class='text-sm font-semibold mb-1.5 mt-3'>$1</h2>",
    )
    .replace(/^- (.*?)$/gm, "<li class='ml-4 list-disc'>$1</li>");
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function NotesSkeleton() {
  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="w-72 flex-shrink-0 border-r border-border flex flex-col bg-card py-2">
        {["n1", "n2", "n3", "n4"].map((k) => (
          <div key={k} className="px-4 py-3 border-b border-border">
            <div className="h-3 w-3/4 rounded bg-muted animate-pulse mb-1.5" />
            <div className="h-2.5 w-1/2 rounded bg-muted animate-pulse opacity-60" />
          </div>
        ))}
      </div>
      <div className="flex-1 px-6 py-6">
        <div className="h-5 w-64 rounded bg-muted animate-pulse mb-4" />
        <div className="space-y-2">
          {[80, 72, 64, 56, 48].map((w) => (
            <div
              key={w}
              className="h-3 rounded bg-muted animate-pulse"
              style={{ width: `${w}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const SEED_NOTES_INIT: Note[] = [
  {
    id: "note-1",
    projectId: "",
    title: "Design System Decision Log",
    category: "decisions",
    content:
      "## Color System\n\nDecided to use OKLCH color space for all tokens. Rationale: better perceptual uniformity, easier to reason about lightness...\n\n## Typography\n\nChose Plus Jakarta Sans as primary typeface. Geometric sans-serif with excellent legibility at small sizes.",
    updatedAt: "2 days ago",
    updatedAtISO: "2026-04-03T09:00:00Z",
    pinned: true,
    archived: false,
    tags: ["design", "system"],
  },
  {
    id: "note-2",
    projectId: "",
    title: "Weekly Team Recap \u2014 W14",
    category: "meetings",
    content:
      "## Wins\n- Shipped auth integration\n- Completed user research round 1\n\n## Challenges\n- Staging environment stability issues\n\n## Next Week\n- Dashboard component implementation\n- API documentation sprint",
    updatedAt: "3 days ago",
    updatedAtISO: "2026-04-02T15:30:00Z",
    pinned: false,
    archived: false,
    tags: ["weekly", "team"],
  },
  {
    id: "note-3",
    projectId: "",
    title: "How to Set Up Local Development",
    category: "references",
    content:
      "## Prerequisites\n- Node.js 20+\n- DFX 0.24+\n- pnpm 9+\n\n## Steps\n1. Clone the repo\n2. Run `pnpm install`\n3. Run `dfx start --background`\n4. Run `dfx deploy`\n5. Run `pnpm dev`",
    updatedAt: "1 week ago",
    updatedAtISO: "2026-03-29T11:00:00Z",
    pinned: false,
    archived: false,
    tags: ["setup", "dev"],
  },
];

// ─── Helper to build Note update payload ─────────────────────────────────────

function toBackendNote(n: Note) {
  return {
    id: n.id,
    projectId: n.projectId,
    title: n.title,
    content: n.content,
    category: n.category,
    pinned: n.pinned,
    updatedAt: n.updatedAt,
    tags: n.tags,
    archived: n.archived,
  };
}

export default function NotesPage() {
  const { canEdit } = useEffectiveRole();
  const { backend: actor, isFetching } = useBackend();
  const { activeProjectId } = useWorkspace();
  const toast = useToast();
  const isMobile = useIsMobile();
  const [mobileView, setMobileView] = useState<"list" | "editor">("list");
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [editMode, setEditMode] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [newTagDraft, setNewTagDraft] = useState("");
  // Pagination for note list
  const [visibleNoteCount, setVisibleNoteCount] = useState(25);
  const titleInputRef = useRef<HTMLInputElement>(null);
  const focusNewNoteRef = useRef(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const prevActiveNoteId = useRef<string | null>(null);
  useEffect(() => {
    if (!activeNote) return;
    if (activeNote.id !== prevActiveNoteId.current) {
      if (focusNewNoteRef.current) {
        setEditMode(true);
      } else {
        setEditMode(false);
      }
      prevActiveNoteId.current = activeNote.id;
    }
  }, [activeNote]);

  useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const result = await actor!.getNotes();
        if (!cancelled) {
          const enriched: Note[] = result.map((n) => ({
            ...n,
            archived: n.archived ?? false,
            updatedAtISO: n.updatedAt,
          }));
          const loaded = enriched.length > 0 ? enriched : SEED_NOTES_INIT;
          setNotes(loaded);
          // Select first non-archived note
          const firstVisible = loaded.find((n) => !n.archived);
          setActiveNote(firstVisible ?? loaded[0] ?? null);
          setIsLoading(false);
        }
      } catch (err) {
        toast.error(toastMessage(err, "load notes"), {
          category: "polling-notes",
        });
        if (!cancelled) {
          setNotes(SEED_NOTES_INIT);
          setActiveNote(SEED_NOTES_INIT[0] ?? null);
          setIsLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, toast]);

  // Filter: "Archived" tab shows archived=true; "All" shows archived=false; category tabs filter by category (and non-archived)
  const filteredNotes = notes.filter((n) => {
    if (categoryFilter === "Archived") {
      // Show only archived notes
      if (!n.archived) return false;
    } else {
      // Hide archived notes from all other views
      if (n.archived) return false;
      if (
        categoryFilter !== "All" &&
        n.category !== categoryFilter.toLowerCase()
      )
        return false;
    }
    return true;
  });

  const pinnedNotes = filteredNotes.filter((n) => n.pinned);
  const unpinnedNotes = filteredNotes.filter((n) => !n.pinned);

  // Apply pagination — combine pinned (always shown first) + unpinned
  const allSortedNotes = [...pinnedNotes, ...unpinnedNotes];
  const visibleNotes = allSortedNotes.slice(0, visibleNoteCount);
  const visiblePinned = visibleNotes.filter((n) => n.pinned);
  const visibleUnpinned = visibleNotes.filter((n) => !n.pinned);
  const hasMoreNotes = allSortedNotes.length > visibleNoteCount;

  function triggerSave() {
    setSaveStatus("saving");
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => setSaveStatus("saved"), 800);
  }

  const handleContentChange = async (value: string) => {
    if (!activeNote || !canEdit) return;
    triggerSave();
    const now = new Date().toISOString();
    const updated: Note = {
      ...activeNote,
      content: value,
      updatedAt: now,
      updatedAtISO: now,
    };
    setNotes((prev) => prev.map((n) => (n.id === activeNote.id ? updated : n)));
    setActiveNote(updated);
    try {
      await actor?.updateNote(toBackendNote(updated));
    } catch (err) {
      setSaveStatus("error");
      toast.error(toastMessage(err, "save note"));
    }
  };

  const togglePin = async () => {
    if (!activeNote || !canEdit) return;
    const next = !activeNote.pinned;
    const updated: Note = { ...activeNote, pinned: next };
    setNotes((prev) => prev.map((n) => (n.id === activeNote.id ? updated : n)));
    setActiveNote(updated);
    try {
      await actor?.updateNote(toBackendNote(updated));
    } catch (err) {
      toast.error(toastMessage(err, "toggle pin"));
    }
  };

  const archiveNote = async () => {
    if (!activeNote || !canEdit) return;
    const updated: Note = { ...activeNote, archived: true, pinned: false };
    setNotes((prev) => prev.map((n) => (n.id === activeNote.id ? updated : n)));
    // Switch to next visible note
    const remaining = notes.filter(
      (n) => n.id !== activeNote.id && !n.archived,
    );
    setActiveNote(remaining[0] ?? null);
    try {
      await actor?.updateNote(toBackendNote(updated));
    } catch (err) {
      toast.error(toastMessage(err, "archive note"));
    }
  };

  const restoreNote = async () => {
    if (!activeNote || !canEdit) return;
    const updated: Note = { ...activeNote, archived: false };
    setNotes((prev) => prev.map((n) => (n.id === activeNote.id ? updated : n)));
    setActiveNote(updated);
    try {
      await actor?.updateNote(toBackendNote(updated));
    } catch (err) {
      toast.error(toastMessage(err, "restore note"));
    }
  };

  const changeCategory = async (cat: string) => {
    if (!activeNote || !canEdit) return;
    const updated: Note = { ...activeNote, category: cat };
    setNotes((prev) => prev.map((n) => (n.id === activeNote.id ? updated : n)));
    setActiveNote(updated);
    try {
      await actor?.updateNote(toBackendNote(updated));
    } catch (err) {
      toast.error(toastMessage(err, "update category"));
    }
  };

  const addTag = async (tag: string) => {
    if (!activeNote || !canEdit || !tag.trim()) return;
    const trimmed = tag.trim().toLowerCase();
    if (activeNote.tags.includes(trimmed)) return;
    const updated: Note = {
      ...activeNote,
      tags: [...activeNote.tags, trimmed],
    };
    setNotes((prev) => prev.map((n) => (n.id === activeNote.id ? updated : n)));
    setActiveNote(updated);
    setNewTagDraft("");
    try {
      await actor?.updateNote(toBackendNote(updated));
    } catch (err) {
      toast.error(toastMessage(err, "add tag"));
    }
  };

  const removeTag = async (tag: string) => {
    if (!activeNote || !canEdit) return;
    const updated: Note = {
      ...activeNote,
      tags: activeNote.tags.filter((t) => t !== tag),
    };
    setNotes((prev) => prev.map((n) => (n.id === activeNote.id ? updated : n)));
    setActiveNote(updated);
    try {
      await actor?.updateNote(toBackendNote(updated));
    } catch (err) {
      toast.error(toastMessage(err, "remove tag"));
    }
  };

  const createNote = async () => {
    if (!canEdit || !actor) return;
    const now = new Date().toISOString();
    const newNote: Note = {
      id: `note-${Date.now()}`,
      projectId: activeProjectId ?? "",
      title: "New Note",
      content: "",
      category: "general",
      pinned: false,
      archived: false,
      updatedAt: now,
      updatedAtISO: now,
      tags: [],
    };
    focusNewNoteRef.current = true;
    setNotes((prev) => [newNote, ...prev]);
    setActiveNote(newNote);
    try {
      await actor.createNote(toBackendNote(newNote));
    } catch (err) {
      toast.error(toastMessage(err, "create note"));
    }
  };

  const duplicateNote = async (note: Note) => {
    if (!canEdit || !actor) return;
    const now = new Date().toISOString();
    const duped: Note = {
      id: `note-${Date.now()}`,
      projectId: note.projectId,
      title: `Copy of ${note.title}`,
      content: note.content,
      category: note.category,
      pinned: false,
      archived: false,
      updatedAt: now,
      updatedAtISO: now,
      tags: [...note.tags],
    };
    setNotes((prev) => {
      const idx = prev.findIndex((n) => n.id === note.id);
      const next = [...prev];
      next.splice(idx + 1, 0, duped);
      return next;
    });
    try {
      await actor.createNote(toBackendNote(duped));
    } catch (err) {
      toast.error(toastMessage(err, "duplicate note"));
    }
  };

  const deleteNote = async () => {
    if (!activeNote || !canEdit) return;
    const idx = notes.findIndex((n) => n.id === activeNote.id);
    const remaining = notes.filter((n) => n.id !== activeNote.id);
    setNotes(remaining);
    setActiveNote(remaining[Math.max(0, idx - 1)] ?? remaining[0] ?? null);
    try {
      await actor?.deleteNote(activeNote.id);
    } catch (err) {
      toast.error(toastMessage(err, "delete note"));
    }
  };

  // Focus title input for newly created notes
  useEffect(() => {
    if (focusNewNoteRef.current && activeNote) {
      focusNewNoteRef.current = false;
      titleInputRef.current?.focus();
      titleInputRef.current?.select();
    }
  });

  const NoteListItem = ({ note, idx }: { note: Note; idx: number }) => (
    <div className="relative group">
      <button
        type="button"
        onClick={() => {
          setActiveNote(note);
          setEditMode(false);
          if (isMobile) setMobileView("editor");
        }}
        className={cn(
          "relative w-full text-left px-4 py-3 border-b border-border transition-colors duration-150",
          activeNote?.id === note.id ? "bg-muted/60" : "hover:bg-muted/40",
        )}
        data-ocid={`notes.note.item.${idx + 1}`}
      >
        {/* Active left accent bar */}
        {activeNote?.id === note.id && (
          <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-primary" />
        )}
        <div className="flex items-start justify-between gap-1">
          <span className="font-medium text-[13px] text-foreground line-clamp-1">
            {note.title}
          </span>
          {note.pinned && (
            <Pin
              size={10}
              className="flex-shrink-0 mt-0.5"
              style={{ color: PIN_COLOR }}
            />
          )}
        </div>
        <div className="text-[11px] text-muted-foreground mt-0.5">
          {note.updatedAt}
        </div>
        <div className="text-[11px] text-muted-foreground mt-1 line-clamp-2">
          {note.content.replace(/[#*>`-]/g, "").slice(0, 80)}
        </div>
        {note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1.5">
            {note.tags.slice(0, 2).map((tag) => (
              <BadgeChip key={tag} variant="label">
                {tag}
              </BadgeChip>
            ))}
          </div>
        )}
      </button>
      {canEdit && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            duplicateNote(note);
          }}
          className="absolute right-2 top-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150 w-6 h-6 flex items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
          title="Duplicate note"
          aria-label="Duplicate note"
          data-ocid={`notes.note.duplicate.${idx + 1}`}
        >
          <Copy size={12} />
        </button>
      )}
    </div>
  );

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {isLoading ? (
        <NotesSkeleton />
      ) : (
        <div className="flex flex-1 overflow-hidden">
          {/* Left panel — note list */}
          <div
            className={cn(
              "flex-shrink-0 flex flex-col border-r border-border bg-card",
              isMobile ? (mobileView === "list" ? "w-full" : "hidden") : "w-64",
            )}
          >
            {/* Panel header: actions */}
            <div className="flex items-center justify-between gap-2 px-3 py-2.5 border-b border-border">
              <SaveIndicator status={saveStatus} />
              {canEdit && (
                <button
                  type="button"
                  onClick={createNote}
                  className="h-7 px-2.5 rounded-lg text-[12px] font-medium flex items-center gap-1 transition-colors duration-150 bg-primary text-primary-foreground hover:bg-primary/90"
                  data-ocid="notes.new.button"
                >
                  <Plus size={12} /> New Note
                </button>
              )}
            </div>
            {/* Filters */}
            <div className="px-3 py-2 border-b border-border overflow-x-auto">
              <FilterTabs
                tabs={CATEGORY_FILTER_TABS}
                active={categoryFilter}
                onChange={setCategoryFilter}
              />
            </div>

            {/* Note list */}
            <div className="flex-1 overflow-y-auto">
              {filteredNotes.length === 0 ? (
                <EmptyState
                  icon={<StickyNote size={18} />}
                  heading={
                    categoryFilter === "Archived"
                      ? "No archived notes"
                      : "No notes yet"
                  }
                  subtext={
                    canEdit && categoryFilter !== "Archived"
                      ? "Click \u2018New Note\u2019 to get started."
                      : undefined
                  }
                  data-ocid="notes.list.empty_state"
                />
              ) : (
                <>
                  {visiblePinned.length > 0 && (
                    <>
                      <div
                        className="px-4 py-1.5 flex items-center gap-1.5 border-b border-border"
                        style={{ background: PIN_BG }}
                      >
                        <Pin size={10} style={{ color: PIN_COLOR }} />
                        <span
                          className="text-[10px] font-semibold tracking-wide"
                          style={{ color: PIN_LABEL_COLOR }}
                        >
                          Pinned
                        </span>
                      </div>
                      {visiblePinned.map((note, idx) => (
                        <NoteListItem key={note.id} note={note} idx={idx} />
                      ))}
                      {visibleUnpinned.length > 0 && (
                        <div className="px-4 py-1.5 border-b border-border bg-muted/20">
                          <span className="text-[10px] font-semibold tracking-wide text-muted-foreground">
                            Other notes
                          </span>
                        </div>
                      )}
                    </>
                  )}
                  {visibleUnpinned.map((note, idx) => (
                    <NoteListItem
                      key={note.id}
                      note={note}
                      idx={visiblePinned.length + idx}
                    />
                  ))}
                  {/* Load more notes */}
                  {hasMoreNotes && (
                    <div className="px-3 py-2">
                      <button
                        type="button"
                        onClick={() => setVisibleNoteCount((v) => v + 25)}
                        className="w-full h-8 text-[12px] font-medium text-muted-foreground hover:text-foreground border border-border rounded-lg hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                        aria-label="Load more notes"
                        data-ocid="notes.load_more"
                      >
                        Load 25 more ({allSortedNotes.length - visibleNoteCount}{" "}
                        remaining)
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Right panel — note editor */}
          {activeNote ? (
            <div
              className={cn(
                "flex-1 flex flex-col min-w-0 bg-card",
                isMobile && mobileView !== "editor" ? "hidden" : "",
              )}
            >
              {/* Note header */}
              <div className="flex items-center gap-2 px-4 md:px-6 py-3.5 border-b border-border">
                {isMobile && (
                  <button
                    type="button"
                    onClick={() => setMobileView("list")}
                    className="flex items-center gap-1 text-[13px] text-muted-foreground mr-1 transition-colors duration-150 hover:text-foreground"
                    aria-label="Back to notes"
                    data-ocid="notes.mobile_back.button"
                  >
                    <ArrowLeft size={16} />
                  </button>
                )}
                <input
                  ref={titleInputRef}
                  value={activeNote.title}
                  onChange={async (e) => {
                    if (!canEdit) return;
                    const v = e.target.value;
                    triggerSave();
                    const now = new Date().toISOString();
                    const updated: Note = {
                      ...activeNote,
                      title: v,
                      updatedAt: now,
                      updatedAtISO: now,
                    };
                    setNotes((prev) =>
                      prev.map((n) => (n.id === activeNote.id ? updated : n)),
                    );
                    setActiveNote(updated);
                    try {
                      await actor?.updateNote(toBackendNote(updated));
                    } catch (err) {
                      setSaveStatus("error");
                      toast.error(toastMessage(err, "save note title"));
                    }
                  }}
                  readOnly={!canEdit}
                  className="flex-1 font-bold text-[18px] text-foreground bg-transparent outline-none focus-visible:ring-0"
                  placeholder="Note title"
                  data-ocid="notes.title.input"
                />

                {/* Archived badge */}
                {activeNote.archived && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground font-medium flex-shrink-0">
                    Archived
                  </span>
                )}

                {canEdit && !activeNote.archived && (
                  <button
                    type="button"
                    onClick={togglePin}
                    aria-label={activeNote.pinned ? "Unpin note" : "Pin note"}
                    title={activeNote.pinned ? "Unpin note" : "Pin note"}
                    className="w-7 h-7 flex items-center justify-center rounded-lg transition-colors duration-150 hover:bg-muted"
                    data-ocid="notes.pin.toggle"
                  >
                    <Pin
                      size={14}
                      style={{
                        color: activeNote.pinned
                          ? PIN_COLOR
                          : "var(--muted-foreground)",
                        fill: activeNote.pinned ? PIN_COLOR : "none",
                      }}
                    />
                  </button>
                )}

                {canEdit && !activeNote.archived ? (
                  <select
                    value={activeNote.category}
                    onChange={(e) => changeCategory(e.target.value)}
                    className="text-[11px] px-2 py-0.5 rounded-full border font-medium outline-none cursor-pointer transition-colors duration-150"
                    style={{
                      background: `${CATEGORY_COLORS[activeNote.category] ?? CATEGORY_FALLBACK}18`,
                      color:
                        CATEGORY_COLORS[activeNote.category] ??
                        CATEGORY_FALLBACK,
                      borderColor: `${CATEGORY_COLORS[activeNote.category] ?? CATEGORY_FALLBACK}40`,
                    }}
                    data-ocid="notes.category.select"
                  >
                    {NOTE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </option>
                    ))}
                  </select>
                ) : (
                  !activeNote.archived && (
                    <span
                      className="text-[11px] px-2 py-0.5 rounded-full font-medium"
                      style={{
                        background: `${CATEGORY_COLORS[activeNote.category] ?? CATEGORY_FALLBACK}18`,
                        color:
                          CATEGORY_COLORS[activeNote.category] ??
                          CATEGORY_FALLBACK,
                      }}
                    >
                      {activeNote.category}
                    </span>
                  )
                )}

                {canEdit && (
                  <>
                    {!activeNote.archived ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setEditMode((v) => !v)}
                          className="text-[12px] px-3 py-1 rounded-lg border border-border transition-colors duration-150 hover:bg-muted text-muted-foreground"
                          data-ocid="notes.edit_toggle.button"
                        >
                          {editMode ? "Preview" : "Edit"}
                        </button>
                        <button
                          type="button"
                          onClick={archiveNote}
                          className="text-[12px] px-2 py-1 rounded-lg border border-border transition-colors duration-150 hover:bg-muted text-muted-foreground"
                          title="Archive note"
                          data-ocid="notes.archive.button"
                        >
                          Archive
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={restoreNote}
                        className="text-[12px] px-3 py-1 rounded-lg border border-primary/30 transition-colors duration-150 hover:bg-primary/10 text-primary"
                        title="Restore note"
                        data-ocid="notes.restore.button"
                      >
                        Restore
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={deleteNote}
                      className="w-7 h-7 flex items-center justify-center rounded-lg text-destructive/60 hover:bg-destructive/10 hover:text-destructive transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring"
                      title="Delete note"
                      aria-label="Delete note"
                      data-ocid="notes.delete.delete_button"
                    >
                      <Trash2 size={14} />
                    </button>
                  </>
                )}
              </div>

              {!canEdit && (
                <div className="px-6 pt-4">
                  <ReadOnlyBanner />
                </div>
              )}

              {/* Content area */}
              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
                {canEdit && editMode && !activeNote.archived ? (
                  <textarea
                    value={activeNote.content}
                    onChange={(e) => handleContentChange(e.target.value)}
                    className="w-full flex-1 min-h-[300px] text-sm text-foreground leading-relaxed bg-transparent outline-none resize-none focus-visible:ring-0"
                    placeholder="Start writing\u2026"
                    data-ocid="notes.content.textarea"
                  />
                ) : (
                  <div
                    className="text-sm leading-relaxed text-foreground"
                    // biome-ignore lint/security/noDangerouslySetInnerHtml: content is sanitized via sanitizeHtml() before rendering
                    dangerouslySetInnerHTML={{
                      __html: sanitizeHtml(renderMarkdown(activeNote.content)),
                    }}
                  />
                )}

                {/* Tags section — reserved space, always visible */}
                {!activeNote.archived && (
                  <div
                    className="border-t border-border pt-4"
                    style={{ minHeight: "60px" }}
                  >
                    <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                      Tags
                    </div>
                    <div className="flex flex-wrap gap-1.5 items-center">
                      {activeNote.tags.map((tag) => (
                        <BadgeChip key={tag} variant="label">
                          {tag}
                          {canEdit && (
                            <button
                              type="button"
                              onClick={() => removeTag(tag)}
                              className="ml-1 w-3 h-3 rounded-full flex items-center justify-center hover:bg-destructive/20 hover:text-destructive transition-colors duration-150"
                              aria-label={`Remove tag ${tag}`}
                              data-ocid="notes.tag.delete_button"
                            >
                              <X size={9} />
                            </button>
                          )}
                        </BadgeChip>
                      ))}
                      {canEdit && (
                        <div className="flex items-center gap-1">
                          <input
                            value={newTagDraft}
                            onChange={(e) => setNewTagDraft(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                addTag(newTagDraft);
                              }
                            }}
                            placeholder="+ Add tag"
                            className="h-6 px-2 text-[11px] border border-dashed border-border rounded-full outline-none focus:border-foreground/40 bg-transparent text-muted-foreground placeholder:text-muted-foreground/60 transition-colors duration-150"
                            style={{ minWidth: "80px", maxWidth: "120px" }}
                            data-ocid="notes.tag.input"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div
              className={cn(
                "flex-1 flex flex-col items-center justify-center",
                isMobile && mobileView !== "editor" ? "hidden" : "",
              )}
              data-ocid="notes.editor.empty_state"
            >
              <EmptyState
                icon={<StickyNote size={18} />}
                heading="Select a note to view it"
                subtext={
                  canEdit ? "Or create a new note to get started." : undefined
                }
                action={
                  canEdit ? (
                    <button
                      type="button"
                      onClick={createNote}
                      className="text-[12px] font-medium flex items-center gap-1 text-primary hover:text-primary/70 transition-colors duration-150"
                      data-ocid="notes.empty.new.button"
                    >
                      <Plus size={12} /> New Note
                    </button>
                  ) : undefined
                }
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
