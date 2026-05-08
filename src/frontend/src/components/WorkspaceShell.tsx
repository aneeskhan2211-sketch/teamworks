import { Suspense, lazy, useRef } from "react";
import { type AppId, useWorkspace } from "../context/WorkspaceContext";
import AISidebar from "./AISidebar";
import BottomNav from "./BottomNav";
import ErrorBoundary from "./ErrorBoundary";
import PageHeader from "./PageHeader";
import PageSkeleton from "./PageSkeleton";
import Sidebar from "./Sidebar";
import UserSettings from "./UserSettings";

const ActivityPage = lazy(() => import("../pages/ActivityPage"));
const CalendarPage = lazy(() => import("../pages/CalendarPage"));
const ChatPage = lazy(() => import("../pages/ChatPage"));
const DocumentsPage = lazy(() => import("../pages/DocumentsPage"));
const HomePage = lazy(() => import("../pages/HomePage"));
const NotesPage = lazy(() => import("../pages/NotesPage"));
const PeoplePage = lazy(() => import("../pages/PeoplePage"));
const PresentationsPage = lazy(() => import("../pages/PresentationsPage"));
const ProjectsPage = lazy(() => import("../pages/ProjectsPage"));
const SheetsPage = lazy(() => import("../pages/SheetsPage"));
const TasksPage = lazy(() => import("../pages/TasksPage"));

// ─── AppLayer ─────────────────────────────────────────────────────────────────
// Mounts each page once on first activation, then keeps it in the DOM forever.
// Active state is toggled via opacity + pointer-events + visibility only —
// never unmount/remount (prevents flicker and preserves in-page scroll state).

function AppLayer({
  appId,
  label,
  mountedRef,
}: {
  appId: AppId;
  label: string;
  mountedRef: React.MutableRefObject<Set<AppId>>;
}) {
  const { activeApp } = useWorkspace();
  const isActive = activeApp === appId;

  // Mark as mounted on first activation
  if (isActive) {
    mountedRef.current.add(appId);
  }

  // Skip render entirely until first activated (lazy mount)
  if (!mountedRef.current.has(appId)) return null;

  return (
    <div
      className="absolute inset-0"
      style={{
        opacity: isActive ? 1 : 0,
        pointerEvents: isActive ? "auto" : "none",
        visibility: isActive ? "visible" : "hidden",
        transition: "opacity 200ms ease",
        zIndex: isActive ? 1 : 0,
        willChange: isActive ? "opacity" : "auto",
      }}
      aria-hidden={!isActive}
      data-ocid={`workspace.${label}.panel`}
    >
      <ErrorBoundary>
        <Suspense fallback={<PageSkeleton />}>
          {appId === "home" && <HomePage />}
          {appId === "documents" && <DocumentsPage />}
          {appId === "sheets" && <SheetsPage />}
          {appId === "presentations" && <PresentationsPage />}
          {appId === "tasks" && <TasksPage />}
          {appId === "calendar" && <CalendarPage />}
          {appId === "chat" && <ChatPage />}
          {appId === "notes" && <NotesPage />}
          {appId === "projects" && <ProjectsPage />}
          {appId === "activity" && <ActivityPage />}
          {appId === "people" && <PeoplePage />}
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}

// ─── WorkspaceShell ───────────────────────────────────────────────────────────

export default function WorkspaceShell() {
  const { sidebarCollapsed, aiPanelOpen, settingsPanelOpen } = useWorkspace();
  const mountedApps = useRef<Set<AppId>>(new Set(["home"]));

  // Sidebar width never animates — immediate swap to avoid reflow
  const sidebarWidth = sidebarCollapsed ? 46 : 200;

  return (
    // Root: full-screen flex row. Overflow hidden prevents scroll bleed.
    <div className="flex h-screen overflow-hidden bg-background">
      {/* ── Desktop Sidebar ─────────────────────────────────────────────────
          flex-shrink-0 ensures it never compresses. Width set via inline style
          so it never animates (no CSS transition on width). Hidden on mobile. */}
      <div
        className="flex-shrink-0 hidden md:block"
        style={{ width: `${sidebarWidth}px` }}
      >
        <Sidebar />
      </div>

      {/* ── Main Column ──────────────────────────────────────────────────────
          flex-1 fills remaining horizontal space.
          min-w-0 prevents children from expanding this beyond available width.
          w-full ensures full width on mobile where sidebar is hidden.
          overflow-hidden clips page content within bounds. */}
      <div className="flex flex-col flex-1 min-w-0 w-full overflow-hidden">
        {/* Page header — fixed height, never participates in scroll */}
        <PageHeader />

        {/* ── Content Area ───────────────────────────────────────────────────
            flex-1 takes all remaining vertical space after header.
            min-h-0 is critical: without it, flex children can expand past the
            container in a flex-col layout, causing overflow.
            relative creates the stacking context for absolute page layers.
            On mobile, pb-14 reserves 56px for the bottom nav so page content
            never hides behind it. */}
        <div className="flex-1 relative overflow-hidden min-h-0 md:pb-0 pb-14">
          <AppLayer appId="home" label="home" mountedRef={mountedApps} />
          <AppLayer
            appId="documents"
            label="documents"
            mountedRef={mountedApps}
          />
          <AppLayer appId="sheets" label="sheets" mountedRef={mountedApps} />
          <AppLayer
            appId="presentations"
            label="presentations"
            mountedRef={mountedApps}
          />
          <AppLayer appId="tasks" label="tasks" mountedRef={mountedApps} />
          <AppLayer
            appId="calendar"
            label="calendar"
            mountedRef={mountedApps}
          />
          <AppLayer appId="chat" label="chat" mountedRef={mountedApps} />
          <AppLayer appId="notes" label="notes" mountedRef={mountedApps} />
          <AppLayer
            appId="projects"
            label="projects"
            mountedRef={mountedApps}
          />
          <AppLayer
            appId="activity"
            label="activity"
            mountedRef={mountedApps}
          />
          <AppLayer appId="people" label="people" mountedRef={mountedApps} />

          {/* ── AI Sidebar ──────────────────────────────────────────────────
              Absolutely positioned — overlays content, does NOT push layout.
              Always in DOM (no conditional render) to avoid reflow on toggle.
              Shown/hidden via opacity + pointer-events only.
              Mobile: full-width. Desktop (md+): fixed 360px. */}
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              bottom: 0,
              zIndex: 10,
              opacity: aiPanelOpen ? 1 : 0,
              pointerEvents: aiPanelOpen ? "auto" : "none",
              visibility: aiPanelOpen ? "visible" : "hidden",
              transition: "opacity 200ms ease",
            }}
            className="w-full md:w-[360px]"
            aria-hidden={!aiPanelOpen}
          >
            <AISidebar />
          </div>
        </div>
      </div>

      {/* ── Mobile Bottom Nav ───────────────────────────────────────────────
          Fixed to bottom of screen — not in the flex row, does not affect layout. */}
      <BottomNav />

      {/* ── User Settings Panel ─────────────────────────────────────────────
          Fixed overlay — completely outside the flex layout flow.
          Opacity-only toggle, no layout impact. */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "320px",
          zIndex: 50,
          opacity: settingsPanelOpen ? 1 : 0,
          pointerEvents: settingsPanelOpen ? "auto" : "none",
          visibility: settingsPanelOpen ? "visible" : "hidden",
          transition: "opacity 200ms ease",
        }}
        aria-hidden={!settingsPanelOpen}
      >
        <UserSettings />
      </div>
    </div>
  );
}
