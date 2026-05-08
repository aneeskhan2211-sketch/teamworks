import { Toaster } from "@/components/ui/sonner";
import { Suspense, lazy, useEffect, useState } from "react";
import { toast as sonnerToast } from "sonner";
import ErrorBoundary from "./components/ErrorBoundary";
import { ToastProvider } from "./components/Toast";
import WorkspaceShell from "./components/WorkspaceShell";
import { RoleProvider } from "./context/RoleContext";
import { WorkspaceProvider } from "./context/WorkspaceContext";
import { useBackend } from "./hooks/useBackend";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { APP_COLORS, STATIC_BG_DARK } from "./utils/appColors";
import { getStoredProfile, isOnboardingComplete } from "./utils/seedData";

const JoinWorkspace = lazy(() => import("./pages/JoinWorkspace"));
const LandingPage = lazy(() => import("./pages/LandingPage"));
const Onboarding = lazy(() => import("./pages/Onboarding"));

/**
 * WorkspaceInitializer — runs backend init silently in the background.
 * It NEVER blocks rendering. Children are rendered immediately.
 * Errors are surfaced as a single toast, not a blocking screen.
 */
function WorkspaceInitializer({ children }: { children: React.ReactNode }) {
  const { backend: actor, isFetching } = useBackend();

  useEffect(() => {
    if (!actor || isFetching) return;

    let cancelled = false;
    async function init() {
      if (!actor) return;
      try {
        const alreadyInit = await actor.isWorkspaceInitialized();
        if (!alreadyInit && !cancelled) {
          const name =
            getStoredProfile()?.workspaceName ?? "TeamWorks Workspace";
          await actor.initializeWorkspace(name);
        }
      } catch (err) {
        if (!cancelled) {
          // Surface a single non-blocking toast — do NOT block the UI
          const msg =
            err instanceof Error
              ? err.message
              : "Failed to connect to workspace. Please refresh and try again.";
          // Use a stable ID so only one toast appears even if called multiple times
          sonnerToast.error(msg, { id: "workspace-init-error" });
        }
      }
    }
    init();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching]);

  // Always render children immediately — no blocking loading screen
  return <>{children}</>;
}

/** Extract /join/:token from pathname, return token or null */
function getJoinToken(): string | null {
  const match = window.location.pathname.match(/^\/join\/([^/]+)/);
  return match ? match[1] : null;
}

export default function App() {
  const { identity, isInitializing, login } = useInternetIdentity();

  // Detect join token on mount (URL-based routing)
  const [joinToken] = useState<string | null>(() => getJoinToken());

  if (isInitializing) {
    return (
      <div
        className="min-h-screen flex items-center justify-center app-fade-in"
        style={{ background: STATIC_BG_DARK }}
      >
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: APP_COLORS.documents }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              aria-label="TeamWorks logo"
              role="img"
            >
              <path
                d="M4 11C4 7.13 7.13 4 11 4s7 3.13 7 7-3.13 7-7 7"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M11 4v2M11 16v2M4 11H2M20 11h-2"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="text-white/60 text-sm">Connecting to TeamWorks…</div>
          <div className="w-5 h-5 border-2 border-white/20 border-t-white/80 rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  // Fallback for lazy-loaded full-page routes (LandingPage, Onboarding, JoinWorkspace)
  const pageFallback = (
    <div
      className="min-h-screen"
      style={{ background: STATIC_BG_DARK }}
      aria-hidden="true"
    />
  );

  // /join/:token — requires identity; prompt login first if not authed
  if (joinToken) {
    if (!identity) {
      return (
        <div className="app-fade-in">
          <ErrorBoundary>
            <Suspense fallback={pageFallback}>
              <LandingPage onLogin={login} />
            </Suspense>
          </ErrorBoundary>
        </div>
      );
    }
    return (
      <div className="app-fade-in">
        <ErrorBoundary>
          <Suspense fallback={pageFallback}>
            <JoinWorkspace
              token={joinToken}
              onComplete={() => {
                window.history.replaceState({}, "", "/");
                window.location.reload();
              }}
            />
          </Suspense>
        </ErrorBoundary>
      </div>
    );
  }

  if (!identity) {
    return (
      <div className="app-fade-in">
        <ErrorBoundary>
          <Suspense fallback={pageFallback}>
            <LandingPage onLogin={login} />
          </Suspense>
        </ErrorBoundary>
      </div>
    );
  }

  if (!isOnboardingComplete()) {
    return (
      <div className="app-fade-in">
        <ErrorBoundary>
          <Suspense fallback={pageFallback}>
            <Onboarding
              onComplete={() => {
                window.location.reload();
              }}
            />
          </Suspense>
        </ErrorBoundary>
      </div>
    );
  }

  return (
    <div className="app-fade-in">
      <ToastProvider>
        <WorkspaceProvider>
          <RoleProvider>
            <WorkspaceInitializer>
              <WorkspaceShell />
              <Toaster />
            </WorkspaceInitializer>
          </RoleProvider>
        </WorkspaceProvider>
      </ToastProvider>
    </div>
  );
}
