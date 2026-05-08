import { c as createLucideIcon, u as useBackend, r as reactExports, j as jsxRuntimeExports, A as APP_COLORS, L as Label, I as Input, B as Button, s as setStoredProfile, a as setOnboardingComplete } from "./index-DOQ1pHde.js";
import { C as CircleAlert } from "./circle-alert-aPyq9Ub7.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode);
function JoinWorkspace({
  token: _token,
  onComplete
}) {
  const { backend: actor, isFetching } = useBackend();
  const [joinState, setJoinState] = reactExports.useState("validating");
  const [workspaceName, setWorkspaceName] = reactExports.useState("");
  const [displayName, setDisplayName] = reactExports.useState("");
  const [nameError, setNameError] = reactExports.useState("");
  const [joinError, setJoinError] = reactExports.useState("");
  reactExports.useEffect(() => {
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
      setStoredProfile({
        displayName: trimmed,
        useCase: "team-member",
        workspaceName,
        role: "member"
      });
      setOnboardingComplete();
      setJoinState("joined");
      setTimeout(onComplete, 800);
    } catch {
      setJoinError("Something went wrong. Please try again.");
      setJoinState("valid");
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && joinState === "valid") {
      void handleJoin();
    }
  };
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
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-9 h-9 rounded-xl flex items-center justify-center",
              style: { background: APP_COLORS.documents },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-white text-lg tracking-tight", children: "TeamWorks" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-md", children: [
          (joinState === "validating" || isFetching) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center transition-opacity duration-200 ease",
              "data-ocid": "join.validating.state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5",
                    style: { background: `${APP_COLORS.documents}22` },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-6 h-6 border-2 border-t-transparent rounded-full animate-spin",
                        style: {
                          borderColor: `${APP_COLORS.documents}60`,
                          borderTopColor: "transparent"
                        }
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-white mb-2", children: "Checking invite link…" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50", children: "Just a moment while we verify your invitation." })
              ]
            }
          ),
          joinState === "invalid" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center transition-opacity duration-200 ease",
              "data-ocid": "join.invalid.state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5",
                    style: { background: "oklch(0.58 0.24 12 / 0.15)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 28, style: { color: "oklch(0.58 0.24 12)" } })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-white mb-2", children: "Invite link not found" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50 mb-6", children: "This invite link is invalid or has expired. Ask a team admin to send you a fresh invite link." }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-xl border p-4 text-left",
                    style: {
                      background: "oklch(0.58 0.24 12 / 0.08)",
                      borderColor: "oklch(0.58 0.24 12 / 0.25)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-white/70 mb-1", children: "What to do next" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/50", children: "Contact the person who invited you and ask them to resend the invitation from the People page in TeamWorks." })
                    ]
                  }
                )
              ]
            }
          ),
          (joinState === "valid" || joinState === "joining") && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "transition-opacity duration-200 ease",
              "data-ocid": "join.form.state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5",
                    style: { background: `${APP_COLORS.documents}22` },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "svg",
                      {
                        width: "28",
                        height: "28",
                        viewBox: "0 0 28 28",
                        fill: "none",
                        "aria-hidden": "true",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "rect",
                            {
                              x: "3",
                              y: "3",
                              width: "9",
                              height: "9",
                              rx: "2",
                              fill: APP_COLORS.documents,
                              fillOpacity: "0.9"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "rect",
                            {
                              x: "16",
                              y: "3",
                              width: "9",
                              height: "9",
                              rx: "2",
                              fill: APP_COLORS.documents,
                              fillOpacity: "0.6"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "rect",
                            {
                              x: "3",
                              y: "16",
                              width: "9",
                              height: "9",
                              rx: "2",
                              fill: APP_COLORS.documents,
                              fillOpacity: "0.6"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "rect",
                            {
                              x: "16",
                              y: "16",
                              width: "9",
                              height: "9",
                              rx: "2",
                              fill: APP_COLORS.documents,
                              fillOpacity: "0.4"
                            }
                          )
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-xl font-semibold text-white text-center mb-1", children: [
                  "Join ",
                  workspaceName || "the workspace"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50 text-center mb-8", children: "You've been invited to collaborate. Enter your name to get started." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-white/70 text-xs uppercase tracking-wide mb-2 block", children: "Your Name" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      placeholder: "e.g. Jordan Lee",
                      value: displayName,
                      onChange: (e) => {
                        setDisplayName(e.target.value);
                        setNameError("");
                      },
                      className: "h-11 bg-white/10 border-white/20 text-white placeholder:text-white/30 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
                      "data-ocid": "join.display_name.input",
                      autoFocus: true,
                      disabled: joinState === "joining"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive mt-1.5 transition-opacity duration-150",
                      style: { opacity: nameError ? 1 : 0, minHeight: "1rem" },
                      "aria-live": "polite",
                      children: nameError || " "
                    }
                  )
                ] }) }),
                joinError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive mt-2 transition-opacity duration-150",
                    "data-ocid": "join.error.state",
                    "aria-live": "polite",
                    children: joinError
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    onClick: () => void handleJoin(),
                    disabled: !displayName.trim() || joinState === "joining",
                    className: "w-full h-11 font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-150 mt-2",
                    "data-ocid": "join.submit.button",
                    children: joinState === "joining" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }),
                      "Joining…"
                    ] }) : "Join workspace"
                  }
                )
              ]
            }
          ),
          joinState === "joined" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "text-center transition-opacity duration-200 ease",
              "data-ocid": "join.success.state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5",
                    style: { background: "oklch(0.55 0.19 160 / 0.15)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CircleCheck,
                      {
                        size: 28,
                        style: { color: "oklch(0.55 0.19 160)" }
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold text-white mb-2", children: "You're in!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-white/50", children: "Opening your workspace…" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  JoinWorkspace as default
};
