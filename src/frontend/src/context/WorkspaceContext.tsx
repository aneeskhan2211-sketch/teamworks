import {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useBackend } from "../hooks/useBackend";
import type { TeamRole } from "../types/roles";

export type AppId =
  | "home"
  | "documents"
  | "sheets"
  | "presentations"
  | "tasks"
  | "calendar"
  | "chat"
  | "notes"
  | "projects"
  | "activity"
  | "people";

// ─── Navigation context (activeApp, activeProjectId) ─────────────────────────

interface NavigationContextType {
  activeApp: AppId;
  setActiveApp: (app: AppId) => void;
  activeProjectId: string | null;
  setActiveProjectId: (id: string | null) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(
  undefined,
);

// ─── UI state context (sidebar, panels) ──────────────────────────────────────

interface UIStateContextType {
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  aiPanelOpen: boolean;
  setAiPanelOpen: (v: boolean) => void;
  settingsPanelOpen: boolean;
  setSettingsPanelOpen: (v: boolean) => void;
}

const UIStateContext = createContext<UIStateContextType | undefined>(undefined);

// ─── Workspace data context (name, roles) ────────────────────────────────────

interface WorkspaceDataContextType {
  workspaceName: string;
  projectRoles: Record<string, TeamRole>;
  setProjectRole: (projectId: string, role: TeamRole) => void;
}

const WorkspaceDataContext = createContext<
  WorkspaceDataContextType | undefined
>(undefined);

// ─── Combined type (backward compat) ─────────────────────────────────────────

export interface WorkspaceContextType
  extends NavigationContextType,
    UIStateContextType,
    WorkspaceDataContextType {}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const DEFAULT_PROJECT_ROLES: Record<string, TeamRole> = {
  "proj-1": "admin",
  "proj-2": "member",
  "proj-3": "viewer",
  "proj-shared": "owner",
};

const PROJECT_ROLES_KEY = "tw_project_roles";

function getStoredProjectRoles(): Record<string, TeamRole> {
  try {
    const raw = localStorage.getItem(PROJECT_ROLES_KEY);
    if (raw) return JSON.parse(raw) as Record<string, TeamRole>;
  } catch {
    /* ignore */
  }
  return DEFAULT_PROJECT_ROLES;
}

function getStoredActiveApp(): AppId {
  try {
    const raw = localStorage.getItem("tw_active_app");
    if (raw) return raw as AppId;
  } catch {
    /* ignore */
  }
  return "home";
}

function getStoredSidebarCollapsed(): boolean {
  try {
    const raw = localStorage.getItem("tw_sidebar_collapsed");
    if (raw !== null) return raw === "true";
  } catch {
    /* ignore */
  }
  return true;
}

// ─── Inner providers (split to isolate re-renders) ────────────────────────────

function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [activeApp, setActiveAppState] = useState<AppId>(getStoredActiveApp);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const setActiveApp = useCallback((app: AppId) => {
    setActiveAppState(app);
    try {
      localStorage.setItem("tw_active_app", app);
    } catch {
      /* ignore */
    }
  }, []);

  const stableSetActiveProjectId = useCallback(
    (id: string | null) => setActiveProjectId(id),
    [],
  );

  const value = useMemo<NavigationContextType>(
    () => ({
      activeApp,
      setActiveApp,
      activeProjectId,
      setActiveProjectId: stableSetActiveProjectId,
    }),
    [activeApp, setActiveApp, activeProjectId, stableSetActiveProjectId],
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

function UIStateProvider({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsedState] = useState<boolean>(
    getStoredSidebarCollapsed,
  );
  const [aiPanelOpen, setAiPanelOpenState] = useState(false);
  const [settingsPanelOpen, setSettingsPanelOpenState] = useState(false);

  const setSidebarCollapsed = useCallback((v: boolean) => {
    setSidebarCollapsedState(v);
    try {
      localStorage.setItem("tw_sidebar_collapsed", String(v));
    } catch {
      /* ignore */
    }
  }, []);

  const setAiPanelOpen = useCallback(
    (v: boolean) => setAiPanelOpenState(v),
    [],
  );
  const setSettingsPanelOpen = useCallback(
    (v: boolean) => setSettingsPanelOpenState(v),
    [],
  );

  const value = useMemo<UIStateContextType>(
    () => ({
      sidebarCollapsed,
      setSidebarCollapsed,
      aiPanelOpen,
      setAiPanelOpen,
      settingsPanelOpen,
      setSettingsPanelOpen,
    }),
    [
      sidebarCollapsed,
      setSidebarCollapsed,
      aiPanelOpen,
      setAiPanelOpen,
      settingsPanelOpen,
      setSettingsPanelOpen,
    ],
  );

  return (
    <UIStateContext.Provider value={value}>{children}</UIStateContext.Provider>
  );
}

function WorkspaceDataProvider({ children }: { children: React.ReactNode }) {
  const { backend: actor } = useBackend();
  const [projectRoles, setProjectRoles] = useState<Record<string, TeamRole>>(
    getStoredProjectRoles,
  );
  const [workspaceName, setWorkspaceName] = useState("TeamWorks");

  useEffect(() => {
    if (!actor) return;
    let cancelled = false;
    async function fetchName() {
      if (!actor) return;
      try {
        const name = await actor.getWorkspaceName();
        if (!cancelled && name) setWorkspaceName(name);
      } catch {
        /* non-fatal */
      }
    }
    void fetchName();
    return () => {
      cancelled = true;
    };
  }, [actor]);

  const setProjectRole = useCallback((projectId: string, role: TeamRole) => {
    setProjectRoles((prev) => {
      const next = { ...prev, [projectId]: role };
      try {
        localStorage.setItem(PROJECT_ROLES_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value = useMemo<WorkspaceDataContextType>(
    () => ({ workspaceName, projectRoles, setProjectRole }),
    [workspaceName, projectRoles, setProjectRole],
  );

  return (
    <WorkspaceDataContext.Provider value={value}>
      {children}
    </WorkspaceDataContext.Provider>
  );
}

// ─── Public provider (compose all three) ─────────────────────────────────────

const InnerProviders = memo(function InnerProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <UIStateProvider>
      <WorkspaceDataProvider>{children}</WorkspaceDataProvider>
    </UIStateProvider>
  );
});

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  return (
    <NavigationProvider>
      <InnerProviders>{children}</InnerProviders>
    </NavigationProvider>
  );
}

// ─── Focused hooks (for components that only need one concern) ────────────────

export function useNavigation(): NavigationContextType {
  const ctx = useContext(NavigationContext);
  if (!ctx)
    throw new Error("useNavigation must be used within WorkspaceProvider");
  return ctx;
}

export function useUIState(): UIStateContextType {
  const ctx = useContext(UIStateContext);
  if (!ctx) throw new Error("useUIState must be used within WorkspaceProvider");
  return ctx;
}

export function useWorkspaceData(): WorkspaceDataContextType {
  const ctx = useContext(WorkspaceDataContext);
  if (!ctx)
    throw new Error("useWorkspaceData must be used within WorkspaceProvider");
  return ctx;
}

// ─── Backward-compatible combined hook ───────────────────────────────────────
// All existing pages import useWorkspace() — this must keep working unchanged.

export function useWorkspace(): WorkspaceContextType {
  const nav = useNavigation();
  const ui = useUIState();
  const data = useWorkspaceData();

  // Each sub-context value object is already memoized, so spreading them into a
  // new object is the only allocation here. useMemo ensures consumers only
  // get a new reference when one of the three slices actually changes.
  return useMemo<WorkspaceContextType>(
    () => ({ ...nav, ...ui, ...data }),
    [nav, ui, data],
  );
}
