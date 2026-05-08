import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useBackend } from "../hooks/useBackend";
import { APP_COLORS } from "../utils/appColors";
import { setOnboardingComplete, setStoredProfile } from "../utils/seedData";

interface JoinWorkspaceProps {
  token: string;
  onComplete: () => void;
}

type JoinState = "validating" | "valid" | "invalid" | "joining" | "joined";

export default function JoinWorkspace({
  token: _token,
  onComplete,
}: JoinWorkspaceProps) {
  const { backend: actor, isFetching } = useBackend();
  const [joinState, setJoinState] = useState<JoinState>("validating");
  const [workspaceName, setWorkspaceName] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [nameError, setNameError] = useState("");
  const [joinError, setJoinError] = useState("");

  // Validate the token by checking the workspace is initialized
  useEffect(() => {
    if (!actor || isFetching) return;

    let cancelled = false;
    async function validate() {
      if (!actor) return;
      try {
        const isInit = await actor.isWorkspaceInitialized();
        if (cancelled) return;
        if (isInit) {
          const name = await actor.getWorkspaceName();
          if (!cancelled) {
            setWorkspaceName(name);
            setJoinState("valid");
          }
        } else {
          if (!cancelled) setJoinState("invalid");
        }
      } catch {
        if (!cancelled) setJoinState("invalid");
      }
    }
    validate();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching]);

  const handleJoin = async () => {
    const trimmed = displayName.trim();
    if (!trimmed) {
      setNameError("Please enter your display name.");
      return;
    }
    if (trimmed.length < 2) {
      setNameError("Name must be at least 2 characters.");
      return;
    }
    setNameError("");
    setJoinError("");
    setJoinState("joining");

    try {
      // Persist member profile locally
      setStoredProfile({
        displayName: trimmed,
        useCase: "team-member",
        workspaceName,
        role: "member",
      });
      setOnboardingComplete();
      setJoinState("joined");
      // Short delay so "joined" state is visible
      setTimeout(onComplete, 800);
    } catch {
      setJoinError("Something went wrong. Please try again.");
      setJoinState("valid");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && joinState === "valid") {
      void handleJoin();
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.13 0.025 264) 0%, oklch(0.20 0.020 264) 100%)",
      }}
      onKeyDown={handleKeyDown}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5 mb-12">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: APP_COLORS.documents }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            aria-label="TeamWorks"
            role="img"
          >
            <rect x="2" y="2" width="6" height="6" rx="1.5" fill="white" />
            <rect
              x="10"
              y="2"
              width="6"
              height="6"
              rx="1.5"
              fill="white"
              fillOpacity="0.7"
            />
            <rect
              x="2"
              y="10"
              width="6"
              height="6"
              rx="1.5"
              fill="white"
              fillOpacity="0.7"
            />
            <rect
              x="10"
              y="10"
              width="6"
              height="6"
              rx="1.5"
              fill="white"
              fillOpacity="0.5"
            />
          </svg>
        </div>
        <span className="font-semibold text-white text-lg tracking-tight">
          TeamWorks
        </span>
      </div>

      {/* Card */}
      <div className="w-full max-w-md">
        {/* Validating */}
        {(joinState === "validating" || isFetching) && (
          <div
            className="text-center transition-opacity duration-200 ease"
            data-ocid="join.validating.state"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: `${APP_COLORS.documents}22` }}
            >
              <div
                className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin"
                style={{
                  borderColor: `${APP_COLORS.documents}60`,
                  borderTopColor: "transparent",
                }}
              />
            </div>
            <h1 className="text-xl font-semibold text-white mb-2">
              Checking invite link…
            </h1>
            <p className="text-sm text-white/50">
              Just a moment while we verify your invitation.
            </p>
          </div>
        )}

        {/* Invalid / expired */}
        {joinState === "invalid" && (
          <div
            className="text-center transition-opacity duration-200 ease"
            data-ocid="join.invalid.state"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: "oklch(0.58 0.24 12 / 0.15)" }}
            >
              <AlertCircle size={28} style={{ color: "oklch(0.58 0.24 12)" }} />
            </div>
            <h1 className="text-xl font-semibold text-white mb-2">
              Invite link not found
            </h1>
            <p className="text-sm text-white/50 mb-6">
              This invite link is invalid or has expired. Ask a team admin to
              send you a fresh invite link.
            </p>
            <div
              className="rounded-xl border p-4 text-left"
              style={{
                background: "oklch(0.58 0.24 12 / 0.08)",
                borderColor: "oklch(0.58 0.24 12 / 0.25)",
              }}
            >
              <p className="text-xs font-semibold text-white/70 mb-1">
                What to do next
              </p>
              <p className="text-xs text-white/50">
                Contact the person who invited you and ask them to resend the
                invitation from the People page in TeamWorks.
              </p>
            </div>
          </div>
        )}

        {/* Valid — show join form */}
        {(joinState === "valid" || joinState === "joining") && (
          <div
            className="transition-opacity duration-200 ease"
            data-ocid="join.form.state"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: `${APP_COLORS.documents}22` }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="3"
                  width="9"
                  height="9"
                  rx="2"
                  fill={APP_COLORS.documents}
                  fillOpacity="0.9"
                />
                <rect
                  x="16"
                  y="3"
                  width="9"
                  height="9"
                  rx="2"
                  fill={APP_COLORS.documents}
                  fillOpacity="0.6"
                />
                <rect
                  x="3"
                  y="16"
                  width="9"
                  height="9"
                  rx="2"
                  fill={APP_COLORS.documents}
                  fillOpacity="0.6"
                />
                <rect
                  x="16"
                  y="16"
                  width="9"
                  height="9"
                  rx="2"
                  fill={APP_COLORS.documents}
                  fillOpacity="0.4"
                />
              </svg>
            </div>

            <h1 className="text-xl font-semibold text-white text-center mb-1">
              Join {workspaceName || "the workspace"}
            </h1>
            <p className="text-sm text-white/50 text-center mb-8">
              You've been invited to collaborate. Enter your name to get
              started.
            </p>

            <div className="space-y-4">
              <div>
                <Label className="text-white/70 text-xs uppercase tracking-wide mb-2 block">
                  Your Name
                </Label>
                <Input
                  placeholder="e.g. Jordan Lee"
                  value={displayName}
                  onChange={(e) => {
                    setDisplayName(e.target.value);
                    setNameError("");
                  }}
                  className="h-11 bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                  data-ocid="join.display_name.input"
                  autoFocus
                  disabled={joinState === "joining"}
                />
                {/* Reserve height to avoid layout shift */}
                <p
                  className="text-xs text-destructive mt-1.5 transition-opacity duration-150"
                  style={{ opacity: nameError ? 1 : 0, minHeight: "1rem" }}
                  aria-live="polite"
                >
                  {nameError || "\u00a0"}
                </p>
              </div>
            </div>

            {joinError && (
              <p
                className="text-xs text-destructive mt-2 transition-opacity duration-150"
                data-ocid="join.error.state"
                aria-live="polite"
              >
                {joinError}
              </p>
            )}

            <Button
              onClick={() => void handleJoin()}
              disabled={!displayName.trim() || joinState === "joining"}
              className="w-full h-11 font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-150 mt-2"
              data-ocid="join.submit.button"
            >
              {joinState === "joining" ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Joining…
                </span>
              ) : (
                "Join workspace"
              )}
            </Button>
          </div>
        )}

        {/* Joined — success */}
        {joinState === "joined" && (
          <div
            className="text-center transition-opacity duration-200 ease"
            data-ocid="join.success.state"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style={{ background: "oklch(0.55 0.19 160 / 0.15)" }}
            >
              <CheckCircle2
                size={28}
                style={{ color: "oklch(0.55 0.19 160)" }}
              />
            </div>
            <h1 className="text-xl font-semibold text-white mb-2">
              You're in!
            </h1>
            <p className="text-sm text-white/50">Opening your workspace…</p>
          </div>
        )}
      </div>
    </div>
  );
}
