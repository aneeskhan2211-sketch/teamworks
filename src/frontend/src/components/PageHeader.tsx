import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Bell,
  Calendar,
  CheckSquare,
  ChevronRight,
  FileText,
  MessageSquare,
  Monitor,
  Plus,
  Search,
  StickyNote,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRole } from "../context/RoleContext";
import { type AppId, useWorkspace } from "../context/WorkspaceContext";
import { useIsMobile } from "../hooks/use-mobile";
import { useBackend } from "../hooks/useBackend";
import {
  type SearchResult,
  type SearchResultApp,
  useGlobalSearch,
} from "../hooks/useGlobalSearch";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  APP_COLORS,
  PRESENCE_COLORS,
  ROLE_BADGE_COLORS,
} from "../utils/appColors";
import {
  SEED_PROJECTS,
  getInitials,
  getStoredProfile,
} from "../utils/seedData";

// ─── Constants ────────────────────────────────────────────────────────────────

const APP_LABELS: Record<string, string> = {
  home: "Home",
  documents: "Documents",
  sheets: "Sheets",
  presentations: "Presentations",
  tasks: "Tasks",
  calendar: "Calendar",
  chat: "Chat",
  notes: "Notes",
  projects: "Projects",
  activity: "Activity",
  people: "People",
};

const ROLE_LABELS: Record<string, string> = {
  owner: "Owner",
  admin: "Admin",
  member: "Member",
  viewer: "Viewer",
};

const PRESENCE_USERS = [
  { name: "Alex Chen", initials: "AC", app: "Tasks" },
  { name: "Jordan Lee", initials: "JL", app: "Documents" },
  { name: "Sam Rivera", initials: "SR", app: "Chat" },
];

const ONLINE_DOT_COLOR = "oklch(0.58 0.20 145)";

const APP_ICONS: Record<SearchResultApp, React.ReactNode> = {
  tasks: <CheckSquare size={11} />,
  documents: <FileText size={11} />,
  notes: <StickyNote size={11} />,
  chat: <MessageSquare size={11} />,
  calendar: <Calendar size={11} />,
  presentations: <Monitor size={11} />,
};

const APP_SECTION_LABELS: Record<SearchResultApp, string> = {
  tasks: "Tasks",
  documents: "Documents",
  notes: "Notes",
  chat: "Chat",
  calendar: "Calendar",
  presentations: "Presentations",
};

const RESULT_APP_IDS: Record<SearchResultApp, AppId> = {
  tasks: "tasks",
  documents: "documents",
  notes: "notes",
  chat: "chat",
  calendar: "calendar",
  presentations: "presentations",
};

// ─── Search result row ────────────────────────────────────────────────────────

function SearchResultRow({
  result,
  isHighlighted,
  onSelect,
}: {
  result: SearchResult;
  isHighlighted: boolean;
  onSelect: (r: SearchResult) => void;
}) {
  const color = APP_COLORS[result.app] ?? APP_COLORS.home;
  return (
    <button
      type="button"
      className="w-full flex items-start gap-2.5 px-3 py-2 text-left transition-colors duration-150"
      style={{
        background: isHighlighted ? "var(--muted)" : "transparent",
      }}
      onClick={() => onSelect(result)}
      data-ocid={`search.result.${result.app}.${result.id}`}
    >
      <span
        className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold flex-shrink-0 mt-0.5"
        style={{ background: `${color}20`, color }}
      >
        {APP_ICONS[result.app]}
        <span>{APP_SECTION_LABELS[result.app]}</span>
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-[12px] font-medium text-foreground leading-tight truncate">
          {result.title}
        </div>
        {result.snippet && (
          <div className="text-[11px] text-muted-foreground leading-tight mt-0.5 truncate">
            {result.snippet}
          </div>
        )}
      </div>
    </button>
  );
}

function SkeletonRow() {
  return (
    <div className="flex items-center gap-2.5 px-3 py-2">
      <div className="w-16 h-4 rounded bg-muted animate-pulse flex-shrink-0" />
      <div className="flex-1 space-y-1">
        <div className="h-3 bg-muted animate-pulse rounded w-3/4" />
        <div className="h-2.5 bg-muted animate-pulse rounded w-1/2" />
      </div>
    </div>
  );
}

// ─── Inline search results panel (absolute, no layout shift) ──────────────────

interface SearchPanelProps {
  search: ReturnType<typeof useGlobalSearch>;
  highlightedIndex: number;
  onSelect: (r: SearchResult) => void;
}

function SearchPanel({ search, highlightedIndex, onSelect }: SearchPanelProps) {
  const { results, loading, error, term } = search;

  const showPanel = term.length >= 2;

  const allResults: SearchResult[] = results
    ? [
        ...results.tasks,
        ...results.documents,
        ...results.notes,
        ...results.chat,
        ...results.calendar,
        ...results.presentations,
      ]
    : [];

  return (
    <div
      className="absolute left-0 top-[calc(100%+6px)] z-50 w-full max-w-[90vw] md:max-w-[384px]"
      aria-live="polite"
    >
      <div
        className="border border-border rounded-xl bg-card shadow-md overflow-hidden"
        style={{
          opacity: showPanel ? 1 : 0,
          pointerEvents: showPanel ? "auto" : "none",
          transition: "opacity 150ms ease",
          maxHeight: "360px",
          overflowY: "auto",
        }}
      >
        {loading ? (
          <>
            <SkeletonRow />
            <SkeletonRow />
            <SkeletonRow />
          </>
        ) : error ? (
          <div className="px-4 py-3 text-[12px] text-destructive">{error}</div>
        ) : allResults.length === 0 ? (
          <div className="px-4 py-4 text-center">
            <p className="text-[12px] text-muted-foreground">
              No results for{" "}
              <span className="font-medium text-foreground">
                &ldquo;{term}&rdquo;
              </span>
            </p>
          </div>
        ) : (
          <>
            {allResults.map((r, i) => (
              <SearchResultRow
                key={`${r.app}-${r.id}`}
                result={r}
                isHighlighted={i === highlightedIndex}
                onSelect={onSelect}
              />
            ))}
            {results && results.total > 0 && (
              <div className="border-t border-border px-3 py-1.5 text-[10px] text-muted-foreground text-right">
                {results.total} result{results.total !== 1 ? "s" : ""}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── Mobile search bar (replaces full header) ─────────────────────────────────

function MobileSearchBar({
  search,
  onClose,
}: {
  search: ReturnType<typeof useGlobalSearch>;
  onClose: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <header className="flex items-center gap-2 px-3 border-b border-border h-[57px] flex-shrink-0 bg-card">
      <div className="flex items-center gap-2 flex-1 h-8 px-3 rounded-lg border border-primary/60 bg-muted/40">
        <Search size={13} className="text-muted-foreground flex-shrink-0" />
        <Input
          ref={inputRef}
          placeholder="Search anything…"
          className="border-0 bg-transparent h-auto p-0 text-[13px] text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
          value={search.term}
          onChange={(e) => search.setTerm(e.target.value)}
          data-ocid="header.mobile_search_input"
          autoComplete="off"
        />
        {search.term && (
          <button
            type="button"
            onClick={() => search.clear()}
            className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors duration-150"
            aria-label="Clear search"
          >
            <X size={12} />
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={() => {
          search.clear();
          onClose();
        }}
        className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-muted transition-colors duration-150 flex-shrink-0"
        aria-label="Close search"
      >
        <X size={16} />
      </button>
    </header>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function PageHeader() {
  const { activeApp, setActiveApp, setSettingsPanelOpen, activeProjectId } =
    useWorkspace();
  const { clear: clearAuth } = useInternetIdentity();
  const { role } = useRole();
  const { backend: actor, isFetching } = useBackend();
  const profile = getStoredProfile();
  const isMobile = useIsMobile();

  const [searchFocused, setSearchFocused] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  // Backend-fetched projects for breadcrumb resolution
  const [backendProjects, setBackendProjects] = useState<
    { id: string; name: string; color: string }[]
  >([]);

  useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    actor
      .getProjects()
      .then((projects) => {
        if (!cancelled) {
          setBackendProjects(
            projects.map((p) => ({ id: p.id, name: p.name, color: p.color })),
          );
        }
      })
      .catch(() => {
        /* fall through to SEED_PROJECTS */
      });
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching]);

  const search = useGlobalSearch();

  const appLabel = APP_LABELS[activeApp] ?? "Home";
  const appColor = APP_COLORS[activeApp] ?? APP_COLORS.home;
  const initials = profile ? getInitials(profile.displayName) : "U";
  const displayName = profile?.displayName ?? "User";
  const roleLabel = ROLE_LABELS[role] ?? "Member";
  const roleBadge = ROLE_BADGE_COLORS[role] ?? ROLE_BADGE_COLORS.member;

  const activeProject = activeProjectId
    ? (backendProjects.find((p) => p.id === activeProjectId) ??
      SEED_PROJECTS.find((p) => p.id === activeProjectId) ??
      null)
    : null;

  const newItems: { label: string; appId: AppId }[] = activeProjectId
    ? [
        { label: "New Task", appId: "tasks" },
        { label: "New Document", appId: "documents" },
        { label: "New Note", appId: "notes" },
      ]
    : [
        { label: "New Document", appId: "documents" },
        { label: "New Task", appId: "tasks" },
        { label: "New Note", appId: "notes" },
        { label: "New Sheet", appId: "sheets" },
        { label: "New Presentation", appId: "presentations" },
      ];

  // Flat list of all results for keyboard navigation
  const allResults: SearchResult[] = search.results
    ? [
        ...search.results.tasks,
        ...search.results.documents,
        ...search.results.notes,
        ...search.results.chat,
        ...search.results.calendar,
        ...search.results.presentations,
      ]
    : [];

  // Cmd+K / Ctrl+K shortcut focuses the search input
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isMobile) {
          setMobileSearchOpen(true);
        } else {
          inputRef.current?.focus();
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobile]);

  // Keyboard navigation within search results
  const handleSearchKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Escape") {
        search.clear();
        setHighlightedIndex(-1);
        inputRef.current?.blur();
        setSearchFocused(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIndex((i) => Math.min(i + 1, allResults.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIndex((i) => Math.max(i - 1, -1));
      } else if (e.key === "Enter" && highlightedIndex >= 0) {
        const result = allResults[highlightedIndex];
        if (result) {
          setActiveApp(RESULT_APP_IDS[result.app]);
          search.clear();
          setHighlightedIndex(-1);
          setSearchFocused(false);
          inputRef.current?.blur();
        }
      }
    },
    [search, allResults, highlightedIndex, setActiveApp],
  );

  // (Highlight index is reset inline in onChange below)

  // Close search panel on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        search.clear();
        setSearchFocused(false);
        setHighlightedIndex(-1);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [search]);

  const handleResultSelect = useCallback(
    (result: SearchResult) => {
      setActiveApp(RESULT_APP_IDS[result.app]);
      search.clear();
      setSearchFocused(false);
      setHighlightedIndex(-1);
    },
    [setActiveApp, search],
  );

  // Mobile: show search bar in place of full header
  if (isMobile && mobileSearchOpen) {
    return (
      <MobileSearchBar
        search={search}
        onClose={() => setMobileSearchOpen(false)}
      />
    );
  }

  return (
    <header
      className="flex items-center border-b border-border h-[57px] flex-shrink-0 bg-card px-3 md:px-4 gap-3"
      style={{ minWidth: 0 }}
    >
      {/* ── LEFT ZONE ─────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {/* Breadcrumb — project dot + name > app name */}
        <div className="flex items-center gap-1.5 text-[13px] min-w-0">
          {activeProject ? (
            <>
              {/* Project color dot + name — desktop only */}
              <button
                type="button"
                onClick={() => setActiveApp("projects")}
                className="hidden md:flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors duration-150 flex-shrink-0"
                data-ocid="header.breadcrumb.project"
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{
                    background: activeProject.color ?? appColor,
                  }}
                />
                <span className="font-medium truncate max-w-[120px]">
                  {activeProject.name}
                </span>
              </button>
              <ChevronRight
                size={11}
                className="text-muted-foreground/40 flex-shrink-0 hidden md:block"
              />
              {/* Current app name — always visible */}
              <span
                className="font-semibold truncate"
                style={{ color: appColor }}
                data-ocid="header.breadcrumb.app"
              >
                {appLabel}
              </span>
            </>
          ) : (
            <span
              className="font-semibold truncate"
              style={{ color: appColor }}
              data-ocid="header.breadcrumb.app"
            >
              {appLabel}
            </span>
          )}
        </div>

        {/* Search input — desktop only, SEPARATE from breadcrumb, fixed width */}
        <div
          ref={searchContainerRef}
          className="relative hidden md:block flex-shrink-0"
          style={{ width: "224px" }}
        >
          <div
            className="flex items-center gap-2 h-8 px-2.5 rounded-lg border transition-colors duration-150"
            style={{
              background: searchFocused
                ? "var(--background)"
                : "oklch(var(--muted))",
              borderColor: searchFocused
                ? "oklch(var(--primary))"
                : "oklch(var(--border))",
            }}
          >
            <Search size={13} className="text-muted-foreground flex-shrink-0" />
            <Input
              ref={inputRef}
              placeholder="Search…"
              className="border-0 bg-transparent h-auto p-0 text-[13px] text-foreground placeholder:text-muted-foreground focus-visible:ring-0 focus-visible:ring-offset-0 min-w-0"
              value={search.term}
              onChange={(e) => {
                search.setTerm(e.target.value);
                setHighlightedIndex(-1);
              }}
              onFocus={() => setSearchFocused(true)}
              onKeyDown={handleSearchKeyDown}
              data-ocid="header.search_input"
              autoComplete="off"
              aria-label="Search workspace"
              aria-autocomplete="list"
              aria-expanded={search.term.length >= 2}
            />
            {search.term ? (
              <button
                type="button"
                onClick={() => {
                  search.clear();
                  setHighlightedIndex(-1);
                  inputRef.current?.focus();
                }}
                className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors duration-150"
                aria-label="Clear search"
              >
                <X size={11} />
              </button>
            ) : (
              <kbd className="text-[10px] text-muted-foreground/40 font-mono flex-shrink-0 leading-none">
                ⌘K
              </kbd>
            )}
          </div>

          {/* Results panel — absolute, opacity reveal, zero layout shift */}
          <SearchPanel
            search={search}
            highlightedIndex={highlightedIndex}
            onSelect={handleResultSelect}
          />
        </div>
      </div>

      {/* ── RIGHT ZONE ────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2 ml-auto flex-shrink-0">
        {/* Presence avatars — lg and above only */}
        <div
          className="hidden lg:flex items-center flex-shrink-0"
          style={{ width: "66px" }}
          aria-label="Online teammates"
        >
          {PRESENCE_USERS.slice(0, 3).map((user, idx) => (
            <div
              key={user.name}
              className="relative flex-shrink-0"
              style={{
                marginLeft: idx === 0 ? 0 : "-7px",
                zIndex: 3 - idx,
              }}
              title={`${user.name} · ${user.app}`}
            >
              <div
                className="w-[26px] h-[26px] rounded-full flex items-center justify-center text-white text-[10px] font-semibold"
                style={{
                  background: PRESENCE_COLORS[idx % PRESENCE_COLORS.length],
                  border: "2px solid var(--card)",
                  boxSizing: "border-box",
                }}
              >
                {user.initials}
              </div>
              <span
                className="absolute bottom-0 right-0 w-[5px] h-[5px] rounded-full"
                style={{
                  background: ONLINE_DOT_COLOR,
                  border: "1.5px solid var(--card)",
                  boxSizing: "border-box",
                }}
              />
            </div>
          ))}
        </div>

        {/* "+ New" button — desktop only */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="secondary"
              size="sm"
              className="hidden md:flex h-7 px-2.5 gap-1 text-[12px] font-medium rounded-lg flex-shrink-0"
              data-ocid="header.new.primary_button"
              aria-label="Create new item"
              aria-haspopup="menu"
            >
              <Plus size={12} />
              New
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-44"
            style={
              {
                "--radix-dropdown-menu-content-transform-origin": "none",
                animation: "none",
              } as React.CSSProperties
            }
          >
            {newItems.map((item) => (
              <DropdownMenuItem
                key={item.appId}
                onClick={() => setActiveApp(item.appId)}
                className="text-[13px]"
                data-ocid={`header.new.${item.appId}.button`}
              >
                {item.label}
              </DropdownMenuItem>
            ))}
            {activeProjectId && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => setActiveApp("calendar")}
                  className="text-[13px]"
                  data-ocid="header.new.calendar.button"
                >
                  New Event
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Mobile search icon */}
        <button
          type="button"
          onClick={() => setMobileSearchOpen(true)}
          className="flex md:hidden w-8 h-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Search"
          data-ocid="header.mobile_search.button"
        >
          <Search size={15} />
        </button>

        {/* Notifications bell */}
        <button
          type="button"
          className="relative w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-150 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring flex-shrink-0"
          data-ocid="header.notifications.button"
          aria-label="Notifications"
        >
          <Bell size={15} className="text-muted-foreground" />
        </button>

        {/* User avatar + dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg px-1.5 py-1 transition-colors duration-150 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring flex-shrink-0"
              data-ocid="header.user.button"
              aria-label={`${displayName} — ${roleLabel}`}
            >
              {/* Avatar circle */}
              <div
                className="w-[28px] h-[28px] rounded-full flex items-center justify-center text-white text-[11px] font-semibold flex-shrink-0"
                style={{ background: APP_COLORS.home }}
              >
                {initials}
              </div>
              {/* Role chip — subtle, desktop only */}
              <span
                className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold flex-shrink-0"
                style={{
                  background: roleBadge.bg,
                  color: roleBadge.text,
                  border: `1px solid ${roleBadge.border}`,
                }}
                aria-label={`Role: ${roleLabel}`}
              >
                {roleLabel}
              </span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="w-52"
            style={
              {
                "--radix-dropdown-menu-content-transform-origin": "none",
                animation: "none",
              } as React.CSSProperties
            }
          >
            <div className="px-3 py-2.5 border-b border-border">
              <div className="font-medium text-[13px] text-foreground truncate">
                {displayName}
              </div>
              <div className="text-[11px] mt-0.5 font-medium text-muted-foreground">
                {roleLabel}
              </div>
            </div>
            <DropdownMenuItem
              onClick={() => setSettingsPanelOpen(true)}
              className="text-[13px]"
              data-ocid="header.settings.link"
            >
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={clearAuth}
              className="text-[13px] text-destructive focus:text-destructive"
              data-ocid="header.signout.button"
            >
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
