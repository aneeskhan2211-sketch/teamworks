/**
 * Shared role types — extracted here to break the circular dependency
 * between WorkspaceContext (which needs TeamRole for projectRoles map)
 * and RoleContext (which needs useWorkspace for effective-role calculation).
 */

export type TeamRole = "owner" | "admin" | "member" | "viewer";

export const ROLE_HIERARCHY: Record<TeamRole, number> = {
  owner: 4,
  admin: 3,
  member: 2,
  viewer: 1,
};
