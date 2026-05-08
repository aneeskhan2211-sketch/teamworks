/**
 * useGlobalSearch
 *
 * Debounced cross-app search. Calls backend.searchWorkspace({ searchTerm })
 * and returns structured results grouped by app type.
 *
 * Falls back to fetching all collections and filtering locally if the backend
 * method is unavailable (older canister version).
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type {
  CalendarEvent,
  ChatMessage,
  Document,
  Note,
  Presentation,
  Task,
} from "../backend.d";
import { useBackend } from "./useBackend";

// ─── Result types ─────────────────────────────────────────────────────────────

export type SearchResultApp =
  | "tasks"
  | "documents"
  | "notes"
  | "chat"
  | "calendar"
  | "presentations";

export interface SearchResult {
  id: string;
  app: SearchResultApp;
  title: string;
  /** Up to 60 chars of content context */
  snippet: string;
  timestamp: string;
}

export interface SearchResults {
  tasks: SearchResult[];
  documents: SearchResult[];
  notes: SearchResult[];
  chat: SearchResult[];
  calendar: SearchResult[];
  presentations: SearchResult[];
  total: number;
}

export interface UseGlobalSearchResult {
  results: SearchResults | null;
  loading: boolean;
  error: string;
  term: string;
  setTerm: (t: string) => void;
  clear: () => void;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const EMPTY_RESULTS: SearchResults = {
  tasks: [],
  documents: [],
  notes: [],
  chat: [],
  calendar: [],
  presentations: [],
  total: 0,
};

function snippet(text: string, maxLen = 60): string {
  if (!text) return "";
  const clean = text.replace(/<[^>]+>/g, " ").trim();
  return clean.length > maxLen ? `${clean.slice(0, maxLen)}…` : clean;
}

function matchesTerm(term: string, ...fields: string[]): boolean {
  const q = term.toLowerCase();
  return fields.some((f) => f.toLowerCase().includes(q));
}

function mapTasks(tasks: Task[], term: string): SearchResult[] {
  return tasks
    .filter((t) => matchesTerm(term, t.title, t.description, t.assignee))
    .map((t) => ({
      id: t.id,
      app: "tasks" as SearchResultApp,
      title: t.title,
      snippet: snippet(t.description),
      timestamp: t.dueDate ?? "",
    }));
}

function mapDocuments(docs: Document[], term: string): SearchResult[] {
  return docs
    .filter((d) => matchesTerm(term, d.title, d.content))
    .map((d) => ({
      id: d.id,
      app: "documents" as SearchResultApp,
      title: d.title,
      snippet: snippet(d.content),
      timestamp: d.updatedAt,
    }));
}

function mapNotes(notes: Note[], term: string): SearchResult[] {
  return notes
    .filter((n) => matchesTerm(term, n.title, n.content, ...n.tags))
    .map((n) => ({
      id: n.id,
      app: "notes" as SearchResultApp,
      title: n.title,
      snippet: snippet(n.content),
      timestamp: n.updatedAt,
    }));
}

function mapChat(msgs: ChatMessage[], term: string): SearchResult[] {
  return msgs
    .filter((m) => matchesTerm(term, m.content, m.authorName))
    .map((m) => ({
      id: m.id,
      app: "chat" as SearchResultApp,
      title: m.authorName,
      snippet: snippet(m.content),
      timestamp: m.timestamp,
    }));
}

function mapEvents(events: CalendarEvent[], term: string): SearchResult[] {
  return events
    .filter((e) => matchesTerm(term, e.title, e.description))
    .map((e) => ({
      id: e.id,
      app: "calendar" as SearchResultApp,
      title: e.title,
      snippet: snippet(e.description),
      timestamp: e.date ?? "",
    }));
}

function mapPresentations(
  preses: Presentation[],
  term: string,
): SearchResult[] {
  return preses
    .filter((p) => matchesTerm(term, p.title, ...p.slides.map((s) => s.title)))
    .map((p) => ({
      id: p.id,
      app: "presentations" as SearchResultApp,
      title: p.title,
      snippet: snippet(p.slides[0]?.body ?? ""),
      timestamp: p.updatedAt,
    }));
}

function buildResults(
  tasks: Task[],
  docs: Document[],
  notes: Note[],
  chat: ChatMessage[],
  events: CalendarEvent[],
  preses: Presentation[],
  term: string,
): SearchResults {
  const t = mapTasks(tasks, term);
  const d = mapDocuments(docs, term);
  const n = mapNotes(notes, term);
  const c = mapChat(chat, term);
  const e = mapEvents(events, term);
  const p = mapPresentations(preses, term);
  return {
    tasks: t,
    documents: d,
    notes: n,
    chat: c,
    calendar: e,
    presentations: p,
    total: t.length + d.length + n.length + c.length + e.length + p.length,
  };
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

const DEBOUNCE_MS = 300;
const MIN_TERM_LENGTH = 2;

export function useGlobalSearch(): UseGlobalSearchResult {
  const { backend: actor, isFetching } = useBackend();
  const [term, setTermState] = useState("");
  const [results, setResults] = useState<SearchResults | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef(false);

  const doSearch = useCallback(
    async (q: string) => {
      if (!actor || isFetching || q.length < MIN_TERM_LENGTH) {
        setResults(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");
      abortRef.current = false;

      try {
        // Try backend searchWorkspace first (may not be in generated types yet,
        // so cast to access it at runtime if available).
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const anyActor = actor as unknown as Record<string, unknown>;
        if (typeof anyActor.searchWorkspace === "function") {
          const raw = await (
            anyActor.searchWorkspace as (arg: {
              searchTerm: string;
            }) => Promise<{
              tasks: Task[];
              documents: Document[];
              notes: Note[];
              chatMessages: ChatMessage[];
              events: CalendarEvent[];
              presentations: Presentation[];
            }>
          )({ searchTerm: q });

          if (abortRef.current) return;

          const r = buildResults(
            raw.tasks,
            raw.documents,
            raw.notes,
            raw.chatMessages,
            raw.events,
            raw.presentations,
            q,
          );
          setResults(r);
        } else {
          // Fallback: parallel fetch + client-side filter
          const [tasks, docs, notes, msgs, events, preses] = await Promise.all([
            actor.getTasks(),
            actor.getDocuments(),
            actor.getNotes(),
            actor.getChatMessages(),
            actor.getCalendarEvents(),
            actor.getPresentations(),
          ]);

          if (abortRef.current) return;
          setResults(buildResults(tasks, docs, notes, msgs, events, preses, q));
        }
      } catch {
        if (!abortRef.current) {
          setError("Search failed. Please try again.");
          setResults(EMPTY_RESULTS);
        }
      } finally {
        if (!abortRef.current) setLoading(false);
      }
    },
    [actor, isFetching],
  );

  // Debounce term changes
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!term || term.length < MIN_TERM_LENGTH) {
      setResults(null);
      setLoading(false);
      setError("");
      return;
    }

    setLoading(true);
    debounceRef.current = setTimeout(() => {
      void doSearch(term);
    }, DEBOUNCE_MS);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [term, doSearch]);

  // Cancel on unmount
  useEffect(() => {
    return () => {
      abortRef.current = true;
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const setTerm = useCallback((t: string) => {
    setTermState(t);
  }, []);

  const clear = useCallback(() => {
    setTermState("");
    setResults(null);
    setLoading(false);
    setError("");
  }, []);

  return { results, loading, error, term, setTerm, clear };
}
