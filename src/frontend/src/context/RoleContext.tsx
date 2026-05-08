import { createContext, useContext, useEffect, useState } from "react";
import { useBackend } from "../hooks/useBackend";
import { ROLE_HIERARCHY, type TeamRole } from "../types/roles";
import { getStoredProfile } from "../utils/seedData";
import { useWorkspace } from "./WorkspaceContext";

// Re-export TeamRole so existing imports from this file still work
export type { TeamRole };

export interface RoleContextType {
  role: TeamRole;
  setRole: (role: TeamRole) => void;
  isOwner: boolean;
  isAdmin: boolean;
  isMember: boolean;
  isViewer: boolean;
  canEdit: boolean;
  canManagePeople: boolean;
  canAccessSettings: boolean;
  canDeleteWorkspace: boolean;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

function roleToContext(
  role: TeamRole,
  setRole: (r: TeamRole) => void,
): RoleContextType {
  const isOwner = role === "owner";
  const isAdmin = role === "owner" || role === "admin";
  const isMember = role === "owner" || role === "admin" || role === "member";
  const isViewer = role === "viewer";
  return {
    role,
    setRole,
    isOwner,
    isAdmin,
    isMember,
    isViewer,
    canEdit: isMember,
    canManagePeople: isAdmin,
    canAccessSettings: isAdmin,
    canDeleteWorkspace: isOwner,
  };
}

function getStoredRole(): TeamRole {
  try {
    // Prefer role from the user profile (set during onboarding or join)
    const profile = getStoredProfile();
    if (
      profile?.role === "owner" ||
      profile?.role === "admin" ||
      profile?.role === "member" ||
      profile?.role === "viewer"
    ) {
      return profile.role;
    }
    // Fall back to demo role switcher value
    const raw = localStorage.getItem("tw_demo_role");
    if (
      raw === "owner" ||
      raw === "admin" ||
      raw === "member" ||
      raw === "viewer"
    ) {
      return raw;
    }
  } catch {
    // ignore
  }
  return "owner";
}

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<TeamRole>(getStoredRole);
  const { backend: actor, isFetching } = useBackend();

  // On workspace init, verify role from backend (if the workspace is live)
  // Since the backend doesn't yet have a member API, we verify it's reachable
  // and trust the locally-stored profile role as the source of truth.
  useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function syncRole() {
      if (!actor) return;
      try {
        // Workspace must be initialized for this to succeed
        const isInit = await actor.isWorkspaceInitialized();
        if (!isInit || cancelled) return;
        // Re-read the local profile role (may have been updated since mount)
        const freshRole = getStoredRole();
        if (!cancelled) setRoleState(freshRole);
      } catch {
        // Non-fatal — keep existing role
      }
    }
    void syncRole();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching]);

  const setRole = (newRole: TeamRole) => {
    setRoleState(newRole);
    try {
      localStorage.setItem("tw_demo_role", newRole);
    } catch {
      // ignore
    }
    // Also update stored profile if one exists
    try {
      const raw = localStorage.getItem("tw_user_profile");
      if (raw) {
        const profile = JSON.parse(raw) as { role?: string };
        profile.role = newRole;
        localStorage.setItem("tw_user_profile", JSON.stringify(profile));
      }
    } catch {
      // ignore
    }
  };

  return (
    <RoleContext.Provider value={roleToContext(role, setRole)}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole(): RoleContextType {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}

/**
 * Returns the MORE RESTRICTIVE of the workspace role and the project-level role.
 * Falls back to workspace role when no active project is set.
 * NOTE: must be called from a component inside both RoleProvider and WorkspaceProvider.
 */
export function useEffectiveRole(): RoleContextType {
  const workspaceCtx = useRole();
  const { activeProjectId, projectRoles } = useWorkspace();

  if (!activeProjectId) return workspaceCtx;

  const projectRole = projectRoles[activeProjectId];
  if (!projectRole) return workspaceCtx;

  const workspaceLevel = ROLE_HIERARCHY[workspaceCtx.role];
  const projectLevel = ROLE_HIERARCHY[projectRole];
  const effectiveRole =
    projectLevel < workspaceLevel ? projectRole : workspaceCtx.role;

  return roleToContext(effectiveRole, workspaceCtx.setRole);
}

export function ReadOnlyBanner() {
  return (
    <div
      className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-[12px] font-medium mb-4 flex-shrink-0"
      style={{
        background: "oklch(0.96 0.06 85 / 0.6)",
        color: "oklch(0.50 0.12 60)",
        border: "1px solid oklch(0.88 0.09 80)",
      }}
      data-ocid="readonly.banner"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M7 4.5v3M7 9.5v.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      You have read-only access. Contact an Admin to make changes.
    </div>
  );
}
