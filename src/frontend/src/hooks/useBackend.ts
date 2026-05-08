import type { backendInterface as FullBackend } from "../backend.d";
/**
 * Typed backend hook.
 *
 * The generated backend.ts only exposes _initializeAccessControlWithSecret in its
 * static interface, but the actual Motoko canister has many more methods.
 * backend.d.ts declares the full API contract.
 *
 * This hook wraps useActor and casts the actor to the full declared interface so
 * all page components can call the backend without runtime errors or TS complaints.
 */
import { useActor } from "./useActor";

export function useBackend(): {
  backend: FullBackend | null;
  isFetching: boolean;
} {
  const { actor, isFetching } = useActor();
  return {
    backend: actor ? (actor as unknown as FullBackend) : null,
    isFetching,
  };
}
