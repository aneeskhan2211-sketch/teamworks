import { c as createLucideIcon, u as useBackend, r as reactExports, j as jsxRuntimeExports, L as Label, I as Input, B as Button, b as cn, s as setStoredProfile, a as setOnboardingComplete } from "./index-DOQ1pHde.js";
import { C as Check } from "./check-B-Ahkoux.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode);
const USE_CASES = [
  {
    id: "team-admin",
    icon: "🏢",
    title: "Setting up for my team",
    desc: "Create a new workspace and invite your team members."
  },
  {
    id: "solo",
    icon: "👤",
    title: "Working solo",
    desc: "Use TeamWorks as your personal productivity suite."
  }
];
function StepDot({ index, current }) {
  const isDone = index < current;
  const isActive = index === current;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn(
        "flex items-center justify-center rounded-full border-2 transition-colors duration-200 ease",
        isDone || isActive ? "w-6 h-6 bg-primary border-primary" : "w-6 h-6 bg-transparent border-muted-foreground/40"
      ),
      children: isDone ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 12, className: "text-primary-foreground" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: cn(
            "text-[10px] font-semibold",
            isActive ? "text-primary-foreground" : "text-muted-foreground/40"
          ),
          children: index + 1
        }
      )
    }
  );
}
function Onboarding({ onComplete }) {
  const { backend: actor } = useBackend();
  const [path, setPath] = reactExports.useState(null);
  const [step, setStep] = reactExports.useState(0);
  const [useCase, setUseCase] = reactExports.useState(null);
  const [displayName, setDisplayName] = reactExports.useState("");
  const [workspaceName, setWorkspaceName] = reactExports.useState("");
  const [defaultApp, setDefaultApp] = reactExports.useState("documents");
  const [completing, setCompleting] = reactExports.useState(false);
  const [inviteInput, setInviteInput] = reactExports.useState("");
  const [inviteError, setInviteError] = reactExports.useState("");
  function extractToken(val) {
    const trimmed = val.trim();
    if (!trimmed) return null;
    const match = trimmed.match(/\/join\/([^/?#\s]+)/);
    if (match) return match[1];
    if (!trimmed.includes("/") && trimmed.length >= 6) return trimmed;
    return null;
  }
  const handleJoinRedirect = () => {
    const token = extractToken(inviteInput);
    if (!token) {
      setInviteError(
        "Please paste a valid invite link (e.g. https://teamworks.app/join/abc123) or token."
      );
      return;
    }
    setInviteError("");
    window.location.href = `/join/${token}`;
  };
  const handleStep0Continue = () => {
    if (useCase) setStep(1);
  };
  const handleStep1Continue = () => {
    if (!displayName.trim()) return;
    const profile = {
      displayName: displayName.trim(),
      useCase,
      workspaceName: useCase === "team-admin" ? workspaceName.trim() || "My Workspace" : void 0,
      role: "owner"
    };
    setStoredProfile(profile);
    setStep(2);
  };
  const handleComplete = async () => {
    var _a;
    setCompleting(true);
    try {
      if (actor) {
        const alreadyInit = await actor.isWorkspaceInitialized();
        if (!alreadyInit) {
          const wsName = (((_a = getStoredProfile()) == null ? void 0 : _a.workspaceName) ?? workspaceName.trim()) || "My Workspace";
          await actor.initializeWorkspace(wsName);
        }
      }
    } catch {
    } finally {
      setOnboardingComplete();
      setCompleting(false);
      onComplete();
    }
  };
  function getStoredProfile() {
    try {
      const raw = localStorage.getItem("tw_user_profile");
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }
  const inviteToken = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2, 10);
  const inviteLink = `${window.location.origin}/join/${inviteToken}`;
  const handleKeyDown = (e) => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen flex flex-col items-center justify-center px-4",
      style: {
        background: "linear-gradient(135deg, oklch(0.13 0.025 264) 0%, oklch(0.20 0.020 264) 100%)"
      },
      onKeyDown: handleKeyDown,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5 mb-12", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl flex items-center justify-center bg-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "svg",
            {
              width: "18",
              height: "18",
              viewBox: "0 0 18 18",
              fill: "none",
              "aria-label": "TeamWorks",
              role: "img",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "2", y: "2", width: "6", height: "6", rx: "1.5", fill: "white" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "rect",
                  {
                    x: "10",
                    y: "2",
                    width: "6",
                    height: "6",
                    rx: "1.5",
                    fill: "white",
                    fillOpacity: "0.7"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "rect",
                  {
                    x: "2",
                    y: "10",
                    width: "6",
                    height: "6",
                    rx: "1.5",
                    fill: "white",
                    fillOpacity: "0.7"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "rect",
                  {
                    x: "10",
                    y: "10",
                    width: "6",
                    height: "6",
                    rx: "1.5",
                    fill: "white",
                    fillOpacity: "0.5"
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-white text-lg tracking-tight", children: "TeamWorks" })
        ] }),
        path === null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "w-full max-w-xl",
            style: { opacity: 1, transition: "opacity 0.2s ease" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-white text-center mb-2", children: "Welcome to TeamWorks" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50 text-center mb-8", children: "Are you setting up a new workspace or joining an existing one?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setPath("create"),
                    className: "w-full text-left p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-white/20 transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    "data-ocid": "onboarding.path.create.button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", role: "img", "aria-hidden": "true", children: "🏗️" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-white", children: "Create a new workspace" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: "You'll be the Owner. Invite your team from inside." })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-muted-foreground/50 text-xs", children: "→" })
                    ] })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setPath("join"),
                    className: "w-full text-left p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/8 hover:border-white/20 transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    "data-ocid": "onboarding.path.join.button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", role: "img", "aria-hidden": "true", children: "🔗" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-white", children: "I have an invite link" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: "Paste your invite link to join an existing workspace." })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-muted-foreground/50 text-xs", children: "→" })
                    ] })
                  }
                )
              ] })
            ]
          }
        ),
        path === "join" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "w-full max-w-md",
            style: { opacity: 1, transition: "opacity 0.2s ease" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-white text-center mb-2", children: "Join a workspace" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50 text-center mb-8", children: "Paste the invite link you received from your team admin." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs uppercase tracking-wide mb-2 block", children: "Invite Link or Token" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    placeholder: "https://teamworks.app/join/abc123…",
                    value: inviteInput,
                    onChange: (e) => {
                      setInviteInput(e.target.value);
                      setInviteError("");
                    },
                    className: "h-11 bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                    "data-ocid": "onboarding.join.invite_input",
                    autoFocus: true
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive mt-1.5 transition-opacity duration-150",
                    style: { opacity: inviteError ? 1 : 0, minHeight: "1rem" },
                    "aria-live": "polite",
                    children: inviteError || " "
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => {
                      setPath(null);
                      setInviteInput("");
                      setInviteError("");
                    },
                    className: "h-11 px-5 border-white/20 text-white/70 hover:bg-white/10 hover:text-white transition-colors duration-150",
                    style: { background: "transparent" },
                    "data-ocid": "onboarding.join.back.button",
                    children: "Back"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    onClick: handleJoinRedirect,
                    disabled: !inviteInput.trim(),
                    className: "flex-1 h-11 font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-150",
                    "data-ocid": "onboarding.join.submit.button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 14, className: "mr-1.5" }),
                      "Open workspace"
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        path === "create" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-10", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StepDot, { index: i, current: step }),
            i < totalSteps - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: cn(
                  "w-8 h-0.5 rounded transition-colors duration-200 ease",
                  i < step ? "bg-primary" : "bg-white/10"
                )
              }
            )
          ] }, i)) }),
          step === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-full max-w-xl",
              style: { opacity: 1, transition: "opacity 0.2s ease" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-white text-center mb-2", children: "How will you use TeamWorks?" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50 text-center mb-8", children: "We'll personalize your experience based on your answer." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: USE_CASES.map((uc) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setUseCase(uc.id),
                    className: cn(
                      "w-full text-left p-5 rounded-xl border transition-colors duration-150 ease outline-none",
                      "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                      useCase === uc.id ? "ring-2 ring-primary bg-primary/5 border-primary/60" : "border-white/10 bg-white/5 hover:bg-white/8 hover:border-white/20"
                    ),
                    "data-ocid": `onboarding.${uc.id}.card`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl", role: "img", "aria-hidden": "true", children: uc.icon }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-white", children: uc.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: uc.desc })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: cn(
                            "ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors duration-150",
                            useCase === uc.id ? "border-primary" : "border-white/20"
                          ),
                          children: useCase === uc.id && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5 rounded-full bg-primary" })
                        }
                      )
                    ] })
                  },
                  uc.id
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      onClick: () => {
                        setPath(null);
                        setUseCase(null);
                      },
                      className: "h-11 px-5 border-white/20 text-white/70 hover:bg-white/10 hover:text-white transition-colors duration-150",
                      style: { background: "transparent" },
                      "data-ocid": "onboarding.step0.back.button",
                      children: "Back"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      onClick: handleStep0Continue,
                      disabled: !useCase,
                      className: "flex-1 h-11 font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-150",
                      "data-ocid": "onboarding.continue.button",
                      children: "Continue"
                    }
                  )
                ] })
              ]
            }
          ),
          step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-full max-w-md",
              style: { opacity: 1, transition: "opacity 0.2s ease" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-white text-center mb-2", children: useCase === "team-admin" ? "Set up your workspace" : "Personal setup" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center mb-8", children: useCase === "team-admin" ? "Your workspace name is how your team will identify it." : "Let's get your personal workspace ready." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                  useCase === "team-admin" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs uppercase tracking-wide mb-2 block", children: "Workspace Name" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        placeholder: "e.g. Acme HQ",
                        value: workspaceName,
                        onChange: (e) => setWorkspaceName(e.target.value),
                        className: "h-11 bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-2 focus-visible:ring-primary",
                        "data-ocid": "onboarding.workspace_name.input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs uppercase tracking-wide mb-2 block", children: "Your Name" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        placeholder: "e.g. Jordan Lee",
                        value: displayName,
                        onChange: (e) => setDisplayName(e.target.value),
                        className: "h-11 bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-2 focus-visible:ring-primary",
                        "data-ocid": "onboarding.display_name.input",
                        autoFocus: true
                      }
                    )
                  ] }),
                  useCase === "solo" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs uppercase tracking-wide mb-2 block", children: "Default App" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: ["Documents", "Tasks", "Notes"].map((app) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setDefaultApp(app.toLowerCase()),
                        className: cn(
                          "flex-1 py-2.5 px-3 rounded-lg border text-sm font-medium transition-colors duration-150",
                          "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 outline-none",
                          defaultApp === app.toLowerCase() ? "ring-2 ring-primary bg-primary/10 border-primary/60 text-primary" : "border-white/15 bg-white/5 text-white/60 hover:bg-white/10 hover:border-white/25"
                        ),
                        "data-ocid": `onboarding.default_app.${app.toLowerCase()}.button`,
                        children: app
                      },
                      app
                    )) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      variant: "outline",
                      onClick: () => setStep(0),
                      className: "h-11 px-5 border-white/20 text-white/70 hover:bg-white/10 hover:text-white transition-colors duration-150",
                      style: { background: "transparent" },
                      "data-ocid": "onboarding.back.button",
                      children: "Back"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      onClick: handleStep1Continue,
                      disabled: !displayName.trim(),
                      className: "flex-1 h-11 font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-150",
                      "data-ocid": "onboarding.setup.submit_button",
                      children: "Continue"
                    }
                  )
                ] })
              ]
            }
          ),
          step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "w-full max-w-md text-center",
              style: { opacity: 1, transition: "opacity 0.2s ease" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl",
                    style: { background: "oklch(0.45 0.16 160 / 0.2)" },
                    role: "img",
                    "aria-label": useCase === "team-admin" ? "Party popper" : "Sparkles",
                    children: useCase === "team-admin" ? "🎉" : "✨"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-white mb-2", children: useCase === "team-admin" ? "Your workspace is ready!" : "You're all set!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-8", children: useCase === "team-admin" ? "Share the invite link below to bring your team in." : "Welcome to TeamWorks. Your workspace is ready." }),
                useCase === "team-admin" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/50 text-xs uppercase tracking-wide mb-2 block", children: "Invite Link" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-10 bg-white/10 border border-white/20 rounded-lg px-3 flex items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/60 text-xs font-mono truncate", children: inviteLink }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "sm",
                        onClick: () => void navigator.clipboard.writeText(inviteLink),
                        className: "h-10 px-4 text-xs bg-primary text-primary-foreground hover:bg-primary/90 transition-opacity duration-150",
                        "data-ocid": "onboarding.copy_invite.button",
                        children: "Copy"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    onClick: () => void handleComplete(),
                    disabled: completing,
                    className: "w-full h-11 font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-opacity duration-150",
                    "data-ocid": "onboarding.start.button",
                    children: completing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }),
                      "Setting up…"
                    ] }) : "Start working"
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  Onboarding as default
};
