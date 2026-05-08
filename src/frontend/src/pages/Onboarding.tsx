import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Check, ExternalLink } from "lucide-react";
import { useState } from "react";
import { useBackend } from "../hooks/useBackend";
import { setOnboardingComplete, setStoredProfile } from "../utils/seedData";
import type { UserProfile } from "../utils/seedData";

type UseCase = "team-admin" | "team-member" | "solo";
type OnboardingPath = "create" | "join" | null;

const USE_CASES = [
  {
    id: "team-admin" as UseCase,
    icon: "🏢",
    title: "Setting up for my team",
    desc: "Create a new workspace and invite your team members.",
  },
  {
    id: "solo" as UseCase,
    icon: "👤",
    title: "Working solo",
    desc: "Use TeamWorks as your personal productivity suite.",
  },
];

interface OnboardingProps {
  onComplete: () => void;
}

function StepDot({ index, current }: { index: number; current: number }) {
  const isDone = index < current;
  const isActive = index === current;
  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full border-2 transition-colors duration-200 ease",
        isDone || isActive
          ? "w-6 h-6 bg-primary border-primary"
          : "w-6 h-6 bg-transparent border-muted-foreground/40",
      )}
    >
      {isDone ? (
        <Check size={12} className="text-primary-foreground" />
      ) : (
        <span
          className={cn(
            "text-[10px] font-semibold",
            isActive ? "text-primary-foreground" : "text-muted-foreground/40",
          )}
        >
          {index + 1}
        </span>
      )}
    </div>
  );
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const { backend: actor } = useBackend();

  // Path selection
  const [path, setPath] = useState<OnboardingPath>(null);

  // Create-workspace path state
  const [step, setStep] = useState(0);
  const [useCase, setUseCase] = useState<UseCase | null>(null);
  const [displayName, setDisplayName] = useState("");
  const [workspaceName, setWorkspaceName] = useState("");
  const [defaultApp, setDefaultApp] = useState("documents");
  const [completing, setCompleting] = useState(false);

  // Join-by-invite path state
  const [inviteInput, setInviteInput] = useState("");
  const [inviteError, setInviteError] = useState("");

  // Extract token from full invite URL or bare token
  function extractToken(val: string): string | null {
    const trimmed = val.trim();
    if (!trimmed) return null;
    const match = trimmed.match(/\/join\/([^/?#\s]+)/);
    if (match) return match[1];
    // Assume it's a bare token if no slashes and reasonable length
    if (!trimmed.includes("/") && trimmed.length >= 6) return trimmed;
    return null;
  }

  const handleJoinRedirect = () => {
    const token = extractToken(inviteInput);
    if (!token) {
      setInviteError(
        "Please paste a valid invite link (e.g. https://teamworks.app/join/abc123) or token.",
      );
      return;
    }
    setInviteError("");
    // Navigate to the /join/:token URL — App.tsx will pick it up
    window.location.href = `/join/${token}`;
  };

  const handleStep0Continue = () => {
    if (useCase) setStep(1);
  };

  const handleStep1Continue = () => {
    if (!displayName.trim()) return;
    const profile: UserProfile = {
      displayName: displayName.trim(),
      useCase: useCase!,
      workspaceName:
        useCase === "team-admin"
          ? workspaceName.trim() || "My Workspace"
          : undefined,
      role: "owner",
    };
    setStoredProfile(profile);
    setStep(2);
  };

  const handleComplete = async () => {
    setCompleting(true);
    try {
      // Initialize workspace on the backend when owner completes onboarding
      if (actor) {
        const alreadyInit = await actor.isWorkspaceInitialized();
        if (!alreadyInit) {
          const wsName =
            (getStoredProfile()?.workspaceName ?? workspaceName.trim()) ||
            "My Workspace";
          await actor.initializeWorkspace(wsName);
        }
      }
    } catch {
      // Non-fatal: workspace init will retry in WorkspaceInitializer
    } finally {
      setOnboardingComplete();
      setCompleting(false);
      onComplete();
    }
  };

  // Helper to get stored profile from what we just set
  function getStoredProfile(): UserProfile | null {
    try {
      const raw = localStorage.getItem("tw_user_profile");
      if (!raw) return null;
      return JSON.parse(raw) as UserProfile;
    } catch {
      return null;
    }
  }

  // Invite link generated for sharing (after onboarding)
  const inviteToken =
    typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2, 10);
  const inviteLink = `${window.location.origin}/join/${inviteToken}`;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      if (path === null) return;
      if (path === "join") {
        handleJoinRedirect();
        return;
      }
      if (step === 0) handleStep0Continue();
      else if (step === 1) handleStep1Continue();
    }
  };

  const totalSteps = 3;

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
        <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-primary">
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

      {/* ─── PATH SELECTION ─── */}
      {path === null && (
        <div
          className="w-full max-w-xl"
          style={{ opacity: 1, transition: "opacity 0.2s ease" }}
        >
          <h1 className="text-xl font-semibold text-white text-center mb-2">
            Welcome to TeamWorks
          </h1>
          <p className="text-sm text-white/50 text-center mb-8">
            Are you setting up a new workspace or joining an existing one?
          </p>
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setPath("create")}
              className="w-full text-left p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-white/20 transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-primary"
              data-ocid="onboarding.path.create.button"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl" role="img" aria-hidden="true">
                  🏗️
                </span>
                <div>
                  <div className="text-sm font-medium text-white">
                    Create a new workspace
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    You'll be the Owner. Invite your team from inside.
                  </div>
                </div>
                <span className="ml-auto text-muted-foreground/50 text-xs">
                  →
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setPath("join")}
              className="w-full text-left p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-white/20 transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-primary"
              data-ocid="onboarding.path.join.button"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl" role="img" aria-hidden="true">
                  🔗
                </span>
                <div>
                  <div className="text-sm font-medium text-white">
                    I have an invite link
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Paste your invite link to join an existing workspace.
                  </div>
                </div>
                <span className="ml-auto text-muted-foreground/50 text-xs">
                  →
                </span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* ─── JOIN PATH ─── */}
      {path === "join" && (
        <div
          className="w-full max-w-md"
          style={{ opacity: 1, transition: "opacity 0.2s ease" }}
        >
          <h1 className="text-xl font-semibold text-white text-center mb-2">
            Join a workspace
          </h1>
          <p className="text-sm text-white/50 text-center mb-8">
            Paste the invite link you received from your team admin.
          </p>

          <div>
            <Label className="text-white/70 text-xs uppercase tracking-wide mb-2 block">
              Invite Link or Token
            </Label>
            <Input
              placeholder="https://teamworks.app/join/abc123…"
              value={inviteInput}
              onChange={(e) => {
                setInviteInput(e.target.value);
                setInviteError("");
              }}
              className="h-11 bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              data-ocid="onboarding.join.invite_input"
              autoFocus
            />
            {/* Reserve space for error */}
            <p
              className="text-xs text-destructive mt-1.5 transition-opacity duration-150"
              style={{ opacity: inviteError ? 1 : 0, minHeight: "1rem" }}
              aria-live="polite"
            >
              {inviteError || "\u00a0"}
            </p>
          </div>

          <div className="flex gap-3 mt-4">
            <Button
              variant="outline"
              onClick={() => {
                setPath(null);
                setInviteInput("");
                setInviteError("");
              }}
              className="h-11 px-5 border-white/20 text-white/70 hover:bg-white/10 hover:text-white transition-colors duration-150"
              style={{ background: "transparent" }}
              data-ocid="onboarding.join.back.button"
            >
              Back
            </Button>
            <Button
              onClick={handleJoinRedirect}
              disabled={!inviteInput.trim()}
              className="flex-1 h-11 font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-150"
              data-ocid="onboarding.join.submit.button"
            >
              <ExternalLink size={14} className="mr-1.5" />
              Open workspace
            </Button>
          </div>
        </div>
      )}

      {/* ─── CREATE PATH ─── */}
      {path === "create" && (
        <>
          {/* Step indicator */}
          <div className="flex items-center gap-3 mb-10">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <StepDot index={i} current={step} />
                {i < totalSteps - 1 && (
                  <div
                    className={cn(
                      "w-8 h-0.5 rounded transition-colors duration-200 ease",
                      i < step ? "bg-primary" : "bg-white/10",
                    )}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Step 0: Use case */}
          {step === 0 && (
            <div
              className="w-full max-w-xl"
              style={{ opacity: 1, transition: "opacity 0.2s ease" }}
            >
              <h1 className="text-xl font-semibold text-white text-center mb-2">
                How will you use TeamWorks?
              </h1>
              <p className="text-sm text-white/50 text-center mb-8">
                We'll personalize your experience based on your answer.
              </p>
              <div className="space-y-3">
                {USE_CASES.map((uc) => (
                  <button
                    type="button"
                    key={uc.id}
                    onClick={() => setUseCase(uc.id)}
                    className={cn(
                      "w-full text-left p-5 rounded-xl border transition-colors duration-150 ease outline-none",
                      "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                      useCase === uc.id
                        ? "ring-2 ring-primary bg-primary/5 border-primary/60"
                        : "border-white/10 bg-white/5 hover:bg-white/8 hover:border-white/20",
                    )}
                    data-ocid={`onboarding.${uc.id}.card`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-2xl" role="img" aria-hidden="true">
                        {uc.icon}
                      </span>
                      <div>
                        <div className="text-sm font-medium text-white">
                          {uc.title}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {uc.desc}
                        </div>
                      </div>
                      <div
                        className={cn(
                          "ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors duration-150",
                          useCase === uc.id
                            ? "border-primary"
                            : "border-white/20",
                        )}
                      >
                        {useCase === uc.id && (
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => {
                    setPath(null);
                    setUseCase(null);
                  }}
                  className="h-11 px-5 border-white/20 text-white/70 hover:bg-white/10 hover:text-white transition-colors duration-150"
                  style={{ background: "transparent" }}
                  data-ocid="onboarding.step0.back.button"
                >
                  Back
                </Button>
                <Button
                  onClick={handleStep0Continue}
                  disabled={!useCase}
                  className="flex-1 h-11 font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-150"
                  data-ocid="onboarding.continue.button"
                >
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* Step 1: Profile + workspace name */}
          {step === 1 && (
            <div
              className="w-full max-w-md"
              style={{ opacity: 1, transition: "opacity 0.2s ease" }}
            >
              <h1 className="text-xl font-semibold text-white text-center mb-2">
                {useCase === "team-admin"
                  ? "Set up your workspace"
                  : "Personal setup"}
              </h1>
              <p className="text-sm text-muted-foreground text-center mb-8">
                {useCase === "team-admin"
                  ? "Your workspace name is how your team will identify it."
                  : "Let's get your personal workspace ready."}
              </p>

              <div className="space-y-4">
                {useCase === "team-admin" && (
                  <div>
                    <Label className="text-white/70 text-xs uppercase tracking-wide mb-2 block">
                      Workspace Name
                    </Label>
                    <Input
                      placeholder="e.g. Acme HQ"
                      value={workspaceName}
                      onChange={(e) => setWorkspaceName(e.target.value)}
                      className="h-11 bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-2 focus-visible:ring-primary"
                      data-ocid="onboarding.workspace_name.input"
                    />
                  </div>
                )}

                <div>
                  <Label className="text-white/70 text-xs uppercase tracking-wide mb-2 block">
                    Your Name
                  </Label>
                  <Input
                    placeholder="e.g. Jordan Lee"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="h-11 bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-2 focus-visible:ring-primary"
                    data-ocid="onboarding.display_name.input"
                    autoFocus
                  />
                </div>

                {useCase === "solo" && (
                  <div>
                    <Label className="text-white/70 text-xs uppercase tracking-wide mb-2 block">
                      Default App
                    </Label>
                    <div className="flex gap-2">
                      {["Documents", "Tasks", "Notes"].map((app) => (
                        <button
                          type="button"
                          key={app}
                          onClick={() => setDefaultApp(app.toLowerCase())}
                          className={cn(
                            "flex-1 py-2.5 px-3 rounded-lg border text-sm font-medium transition-colors duration-150",
                            "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 outline-none",
                            defaultApp === app.toLowerCase()
                              ? "ring-2 ring-primary bg-primary/10 border-primary/60 text-primary"
                              : "border-white/15 bg-white/5 text-white/60 hover:bg-white/10 hover:border-white/25",
                          )}
                          data-ocid={`onboarding.default_app.${app.toLowerCase()}.button`}
                        >
                          {app}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setStep(0)}
                  className="h-11 px-5 border-white/20 text-white/70 hover:bg-white/10 hover:text-white transition-colors duration-150"
                  style={{ background: "transparent" }}
                  data-ocid="onboarding.back.button"
                >
                  Back
                </Button>
                <Button
                  onClick={handleStep1Continue}
                  disabled={!displayName.trim()}
                  className="flex-1 h-11 font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-150"
                  data-ocid="onboarding.setup.submit_button"
                >
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Completion */}
          {step === 2 && (
            <div
              className="w-full max-w-md text-center"
              style={{ opacity: 1, transition: "opacity 0.2s ease" }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl"
                style={{ background: "oklch(0.45 0.16 160 / 0.2)" }}
                role="img"
                aria-label={
                  useCase === "team-admin" ? "Party popper" : "Sparkles"
                }
              >
                {useCase === "team-admin" ? "🎉" : "✨"}
              </div>
              <h1 className="text-xl font-semibold text-white mb-2">
                {useCase === "team-admin"
                  ? "Your workspace is ready!"
                  : "You're all set!"}
              </h1>
              <p className="text-sm text-muted-foreground mb-8">
                {useCase === "team-admin"
                  ? "Share the invite link below to bring your team in."
                  : "Welcome to TeamWorks. Your workspace is ready."}
              </p>

              {useCase === "team-admin" && (
                <div className="mb-6">
                  <Label className="text-white/50 text-xs uppercase tracking-wide mb-2 block">
                    Invite Link
                  </Label>
                  <div className="flex gap-2">
                    <div className="flex-1 h-10 bg-white/10 border border-white/20 rounded-lg px-3 flex items-center">
                      <span className="text-white/60 text-xs font-mono truncate">
                        {inviteLink}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      onClick={() =>
                        void navigator.clipboard.writeText(inviteLink)
                      }
                      className="h-10 px-4 text-xs bg-primary text-primary-foreground hover:bg-primary/90 transition-opacity duration-150"
                      data-ocid="onboarding.copy_invite.button"
                    >
                      Copy
                    </Button>
                  </div>
                </div>
              )}

              <Button
                onClick={() => void handleComplete()}
                disabled={completing}
                className="w-full h-11 font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-opacity duration-150"
                data-ocid="onboarding.start.button"
              >
                {completing ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Setting up…
                  </span>
                ) : (
                  "Start working"
                )}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
