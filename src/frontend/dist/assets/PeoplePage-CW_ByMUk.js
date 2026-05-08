import { c as createLucideIcon, i as useRole, u as useBackend, l as useToast, r as reactExports, j as jsxRuntimeExports, R as ReadOnlyBanner, U as Users, E as EmptyState, y as AUTHOR_COLORS, a1 as getInitials, p as Send, B as Button, K as RefreshCw, e as Activity, a2 as AuditLogTab, z as getStoredProfile, t as toastMessage } from "./index-DOQ1pHde.js";
import { B as BadgeChip } from "./BadgeChip-BHd3gXxn.js";
import { C as Copy } from "./copy-1RzqUJa2.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode);
const ROLE_OPTIONS = [
  { value: "owner", label: "Owner" },
  { value: "admin", label: "Admin" },
  { value: "member", label: "Member" },
  { value: "viewer", label: "Viewer" }
];
function makeSelfMember() {
  const profile = getStoredProfile();
  return {
    id: "self",
    name: (profile == null ? void 0 : profile.displayName) ?? "You",
    email: "—",
    role: (profile == null ? void 0 : profile.role) ?? "owner",
    isYou: true,
    colorIndex: 0,
    joinedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function generateToken() {
  return typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Math.random().toString(36).slice(2)}-${Date.now().toString(36)}`;
}
function getOrCreateInviteToken() {
  try {
    const stored = localStorage.getItem("tw_invite_token");
    if (stored) return stored;
  } catch {
  }
  const token = generateToken();
  try {
    localStorage.setItem("tw_invite_token", token);
  } catch {
  }
  return token;
}
function MemberSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg p-4 flex items-center gap-3 animate-pulse", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-muted flex-shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3.5 bg-muted rounded w-32" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 bg-muted rounded w-24 opacity-60" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-5 w-16 bg-muted rounded-full" })
  ] });
}
function PeoplePage() {
  const { role, setRole, canManagePeople, isAdmin } = useRole();
  const { backend: actor } = useBackend();
  const toast = useToast();
  const [activeTab, setActiveTab] = reactExports.useState("team");
  const [members, setMembers] = reactExports.useState([]);
  const [loading, setLoading] = reactExports.useState(true);
  const [fetchError, setFetchError] = reactExports.useState("");
  const [savingRoleId, setSavingRoleId] = reactExports.useState(null);
  const [inviteToken, setInviteToken] = reactExports.useState(getOrCreateInviteToken);
  const [emailInput, setEmailInput] = reactExports.useState("");
  const [emailSent, setEmailSent] = reactExports.useState(false);
  const [emailError, setEmailError] = reactExports.useState("");
  const [sending, setSending] = reactExports.useState(false);
  const [copied, setCopied] = reactExports.useState(false);
  const inviteLink = `${window.location.origin}/join/${inviteToken}`;
  reactExports.useEffect(() => {
    if (!actor) return;
    let cancelled = false;
    async function fetchMembers() {
      setLoading(true);
      setFetchError("");
      try {
        const profile = getStoredProfile();
        const selfName = (profile == null ? void 0 : profile.displayName) ?? "";
        const users = await actor.getWorkspaceMembers();
        if (cancelled) return;
        if (users.length === 0) {
          setMembers([makeSelfMember()]);
        } else {
          const mapped = users.map((u, idx) => {
            const isYou = selfName !== "" && u.displayName.toLowerCase() === selfName.toLowerCase();
            return {
              id: u.id,
              name: u.displayName || u.email || u.id,
              email: u.email,
              role: u.workspaceRole ?? "member",
              isYou,
              colorIndex: idx % AUTHOR_COLORS.length,
              joinedAt: u.createdAt ? new Date(Number(u.createdAt) / 1e6).toISOString() : void 0
            };
          });
          mapped.sort((a, b) => {
            if (a.isYou) return -1;
            if (b.isYou) return 1;
            return a.name.localeCompare(b.name);
          });
          setMembers(mapped);
        }
      } catch (err) {
        if (!cancelled) {
          setFetchError(toastMessage(err, "load team members"));
          setMembers([makeSelfMember()]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void fetchMembers();
    return () => {
      cancelled = true;
    };
  }, [actor]);
  const handleRoleChange = async (memberId, newRole) => {
    setSavingRoleId(memberId);
    setMembers(
      (prev) => prev.map((m) => m.id === memberId ? { ...m, role: newRole } : m)
    );
    const member = members.find((m) => m.id === memberId);
    if (member == null ? void 0 : member.isYou) setRole(newRole);
    try {
      if (actor && memberId !== "self") {
        await actor.setUserWorkspaceRole(memberId, newRole);
      }
    } catch (err) {
      toast.error(toastMessage(err, "update role"));
      setMembers(
        (prev) => prev.map(
          (m) => m.id === memberId ? { ...m, role: (member == null ? void 0 : member.role) ?? newRole } : m
        )
      );
    } finally {
      setTimeout(() => setSavingRoleId(null), 800);
    }
  };
  const handleSendInvite = async () => {
    if (!emailInput.trim()) {
      setEmailError("Please enter an email address.");
      return;
    }
    if (!isValidEmail(emailInput.trim())) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError("");
    setSending(true);
    try {
      const profile = getStoredProfile();
      const senderName = (profile == null ? void 0 : profile.displayName) ?? "A teammate";
      if (actor) {
        const result = await actor.createInvite(emailInput.trim(), senderName);
        const newToken = result.token;
        try {
          localStorage.setItem("tw_invite_token", newToken);
        } catch {
        }
        setInviteToken(newToken);
      }
      setEmailSent(true);
      setTimeout(() => {
        setEmailSent(false);
        setEmailInput("");
      }, 4e3);
    } catch (err) {
      setEmailError(toastMessage(err, "send invite"));
    } finally {
      setSending(false);
    }
  };
  const handleRegenerateLink = () => {
    const newToken = generateToken();
    try {
      localStorage.setItem("tw_invite_token", newToken);
    } catch {
    }
    setInviteToken(newToken);
  };
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    } catch {
    }
  };
  const tabs = [
    { id: "team", label: "Team", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 13 }) },
    ...canManagePeople ? [
      {
        id: "invites",
        label: "Invites",
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 13 })
      }
    ] : [],
    ...isAdmin ? [
      {
        id: "activity",
        label: "Activity",
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 13 })
      }
    ] : []
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-full overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center border-b border-border flex-shrink-0 px-6",
        role: "tablist",
        "aria-label": "People sections",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-1", children: tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": isActive,
                "aria-controls": `people-tab-${tab.id}`,
                onClick: () => setActiveTab(tab.id),
                className: `flex items-center gap-1.5 py-2.5 px-1 mr-5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary border-b-2 ${isActive ? "text-foreground border-primary" : "text-muted-foreground border-transparent hover:text-foreground hover:border-border"}`,
                "data-ocid": `people.tab.${tab.id}.button`,
                children: [
                  tab.icon,
                  tab.label
                ]
              },
              tab.id
            );
          }) }),
          canManagePeople && activeTab !== "activity" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setActiveTab("invites"),
              className: "h-7 px-2.5 rounded-lg text-[12px] font-medium flex items-center gap-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-150 flex-shrink-0 mb-0.5",
              "data-ocid": "people.invite.header_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 12 }),
                " Invite"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        id: "people-tab-team",
        role: "tabpanel",
        "aria-label": "Team members",
        className: "flex-1 overflow-auto p-4 md:p-6 flex flex-col gap-6",
        style: { display: activeTab === "team" ? "flex" : "none" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ReadOnlyBanner, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-muted/40 rounded-lg border border-border p-4",
              "data-ocid": "people.role_switcher.card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] font-semibold text-foreground mb-1", children: "Preview as role" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: "Switch roles to see how TeamWorks looks for different team members." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: ROLE_OPTIONS.map((opt) => {
                  const isActive = role === opt.value;
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setRole(opt.value),
                      className: `px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 outline-none ${isActive ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:text-foreground hover:bg-accent"}`,
                      "data-ocid": `people.role_switcher.${opt.value}.toggle`,
                      children: opt.label
                    },
                    opt.value
                  );
                }) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "people.team.card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 13, className: "text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Team Members" }),
              !loading && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
                members.length,
                " ",
                members.length === 1 ? "member" : "members"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10", "aria-live": "polite", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "rounded-lg border p-3 text-xs text-destructive transition-opacity duration-150",
                style: {
                  background: "oklch(0.58 0.24 12 / 0.08)",
                  borderColor: "oklch(0.58 0.24 12 / 0.25)",
                  opacity: fetchError ? 1 : 0,
                  pointerEvents: fetchError ? "auto" : "none"
                },
                "data-ocid": "people.team.error_state",
                children: fetchError || " "
              }
            ) }),
            loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: ["sk-1", "sk-2", "sk-3"].map((id) => /* @__PURE__ */ jsxRuntimeExports.jsx(MemberSkeleton, {}, id)) }) : members.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              EmptyState,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 18 }),
                heading: "No team members yet",
                subtext: "Invite your team to get started.",
                "data-ocid": "people.team.empty_state"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: members.map((member, idx) => {
              const avatarColor = AUTHOR_COLORS[member.colorIndex % AUTHOR_COLORS.length];
              const isSaving = savingRoleId === member.id;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-card border border-border rounded-lg p-4 flex items-center gap-3 hover:bg-accent transition-colors duration-150",
                  "data-ocid": `people.team.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-[13px] flex-shrink-0",
                        style: { background: avatarColor },
                        children: getInitials(member.name)
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm font-medium text-foreground truncate", children: [
                        member.name,
                        member.isYou && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 text-[10px] px-1 py-0.5 rounded bg-muted text-muted-foreground font-normal", children: "You" })
                      ] }),
                      member.email && member.email !== "—" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground truncate", children: member.email }) : member.joinedAt ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                        "Joined",
                        " ",
                        new Date(member.joinedAt).toLocaleDateString()
                      ] }) : null
                    ] }),
                    canManagePeople ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      isSaving && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground transition-opacity duration-150", children: "Saved" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "select",
                        {
                          value: member.role,
                          onChange: (e) => void handleRoleChange(
                            member.id,
                            e.target.value
                          ),
                          className: "text-xs text-muted-foreground cursor-pointer hover:text-foreground transition-colors duration-150 border border-border rounded-md bg-background px-2 py-1 outline-none focus-visible:ring-2 focus-visible:ring-primary",
                          "data-ocid": `people.team.item.role.select.${idx + 1}`,
                          children: ROLE_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: opt.value, children: opt.label }, opt.value))
                        }
                      )
                    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                      BadgeChip,
                      {
                        variant: `role-${member.role}`,
                        className: "ml-auto",
                        children: member.role.charAt(0).toUpperCase() + member.role.slice(1)
                      }
                    )
                  ]
                },
                member.id
              );
            }) })
          ] })
        ]
      }
    ),
    canManagePeople && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        id: "people-tab-invites",
        role: "tabpanel",
        "aria-label": "Invite team members",
        className: "flex-1 overflow-auto p-4 md:p-6 flex flex-col gap-6",
        style: { display: activeTab === "invites" ? "flex" : "none" },
        "data-ocid": "people.invite.card",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            id: "people-invite-section",
            className: "bg-muted/40 rounded-lg p-4 flex flex-col gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Invite Team Members" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "email",
                      value: emailInput,
                      onChange: (e) => {
                        setEmailInput(e.target.value);
                        setEmailError("");
                      },
                      onKeyDown: (e) => {
                        if (e.key === "Enter") void handleSendInvite();
                      },
                      placeholder: "colleague@company.com",
                      className: "flex-1 h-9 px-3 text-[13px] border border-input rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 bg-background transition-colors duration-150",
                      "data-ocid": "people.invite.input",
                      disabled: sending
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => void handleSendInvite(),
                      disabled: !emailInput.trim() || sending,
                      className: "h-9 px-4 rounded-lg text-[13px] font-medium flex items-center gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-150 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed",
                      "data-ocid": "people.invite.submit_button",
                      children: [
                        sending ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 13 }),
                        "Send Invite"
                      ]
                    }
                  )
                ] }),
                emailError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-destructive",
                    "data-ocid": "people.invite.error_state",
                    children: emailError
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs transition-opacity duration-150 ease",
                    style: {
                      opacity: emailSent ? 1 : 0,
                      minHeight: "1em",
                      color: "oklch(0.55 0.19 160)"
                    },
                    "data-ocid": "people.invite.success_state",
                    "aria-live": "polite",
                    children: emailSent ? `Invite link ready for ${emailInput || "that address"} — share the link below` : " "
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-card border border-border rounded-lg p-3 flex items-center gap-2",
                  "data-ocid": "people.invite_link.card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-sm font-mono text-muted-foreground truncate", children: inviteLink }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        size: "sm",
                        variant: "outline",
                        className: "h-7 flex-shrink-0 text-xs min-w-[60px] relative",
                        onClick: () => void handleCopyLink(),
                        "data-ocid": "people.invite_link.copy_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 12, className: "mr-1" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "transition-opacity duration-150 ease absolute inset-0 flex items-center justify-center",
                              style: { opacity: copied ? 1 : 0 },
                              "aria-live": "polite",
                              children: "Copied!"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "transition-opacity duration-150 ease",
                              style: { opacity: copied ? 0 : 1 },
                              children: "Copy"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        size: "sm",
                        variant: "outline",
                        className: "h-7 flex-shrink-0",
                        onClick: handleRegenerateLink,
                        title: "Generate new invite link",
                        "aria-label": "Generate new invite link",
                        "data-ocid": "people.invite_link.regenerate_button",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 12 })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Share this link with your team. Anyone with it can join as a Member." })
            ]
          }
        )
      }
    ),
    isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        id: "people-tab-activity",
        role: "tabpanel",
        "aria-label": "Team activity log",
        className: "flex-1 overflow-auto",
        style: { display: activeTab === "activity" ? "block" : "none" },
        "data-ocid": "people.activity.panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 13, className: "text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: "Team Activity" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AuditLogTab, {})
        ]
      }
    )
  ] });
}
export {
  PeoplePage as default
};
