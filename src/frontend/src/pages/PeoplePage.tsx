import { Button } from "@/components/ui/button";
import { Activity, Copy, Mail, RefreshCw, Send, Users } from "lucide-react";
import { useEffect, useState } from "react";
import type { User } from "../backend.d";
import { AuditLogTab } from "../components/AuditLogTab";
import { BadgeChip } from "../components/BadgeChip";
import { EmptyState } from "../components/EmptyState";
import { useToast } from "../components/Toast";
import { ReadOnlyBanner, useRole } from "../context/RoleContext";
import type { TeamRole } from "../context/RoleContext";
import { useBackend } from "../hooks/useBackend";
import { AUTHOR_COLORS } from "../utils/appColors";
import { toastMessage } from "../utils/errorHelpers";
import { getInitials, getStoredProfile } from "../utils/seedData";

interface WorkspaceMember {
  id: string;
  name: string;
  email: string;
  role: TeamRole;
  isYou: boolean;
  colorIndex: number;
  joinedAt?: string;
}

const ROLE_OPTIONS: Array<{ value: TeamRole; label: string }> = [
  { value: "owner", label: "Owner" },
  { value: "admin", label: "Admin" },
  { value: "member", label: "Member" },
  { value: "viewer", label: "Viewer" },
];

type PeopleTab = "team" | "invites" | "activity";

/** Fall back self-member when backend has no records yet */
function makeSelfMember(): WorkspaceMember {
  const profile = getStoredProfile();
  return {
    id: "self",
    name: profile?.displayName ?? "You",
    email: "—",
    role: (profile?.role as TeamRole) ?? "owner",
    isYou: true,
    colorIndex: 0,
    joinedAt: new Date().toISOString(),
  };
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function generateToken(): string {
  return typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Math.random().toString(36).slice(2)}-${Date.now().toString(36)}`;
}

function getOrCreateInviteToken(): string {
  try {
    const stored = localStorage.getItem("tw_invite_token");
    if (stored) return stored;
  } catch {
    /* ignore */
  }
  const token = generateToken();
  try {
    localStorage.setItem("tw_invite_token", token);
  } catch {
    /* ignore */
  }
  return token;
}

function MemberSkeleton() {
  return (
    <div className="bg-card border border-border rounded-lg p-4 flex items-center gap-3 animate-pulse">
      <div className="w-10 h-10 rounded-full bg-muted flex-shrink-0" />
      <div className="flex-1 min-w-0 space-y-2">
        <div className="h-3.5 bg-muted rounded w-32" />
        <div className="h-2.5 bg-muted rounded w-24 opacity-60" />
      </div>
      <div className="h-5 w-16 bg-muted rounded-full" />
    </div>
  );
}

export default function PeoplePage() {
  const { role, setRole, canManagePeople, isAdmin } = useRole();
  const { backend: actor } = useBackend();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState<PeopleTab>("team");

  const [members, setMembers] = useState<WorkspaceMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  // Role save states
  const [savingRoleId, setSavingRoleId] = useState<string | null>(null);

  // Invite state
  const [inviteToken, setInviteToken] = useState(getOrCreateInviteToken);
  const [emailInput, setEmailInput] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const inviteLink = `${window.location.origin}/join/${inviteToken}`;

  // Load members from backend
  useEffect(() => {
    if (!actor) return;
    let cancelled = false;
    async function fetchMembers() {
      setLoading(true);
      setFetchError("");
      try {
        const profile = getStoredProfile();
        const selfName = profile?.displayName ?? "";
        const users: User[] = await actor!.getWorkspaceMembers();
        if (cancelled) return;

        if (users.length === 0) {
          setMembers([makeSelfMember()]);
        } else {
          const mapped = users.map((u, idx) => {
            const isYou =
              selfName !== "" &&
              u.displayName.toLowerCase() === selfName.toLowerCase();
            return {
              id: u.id,
              name: u.displayName || u.email || u.id,
              email: u.email,
              role: (u.workspaceRole as unknown as TeamRole) ?? "member",
              isYou,
              colorIndex: idx % AUTHOR_COLORS.length,
              joinedAt: u.createdAt
                ? new Date(Number(u.createdAt) / 1_000_000).toISOString()
                : undefined,
            } satisfies WorkspaceMember;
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

  const handleRoleChange = async (memberId: string, newRole: TeamRole) => {
    setSavingRoleId(memberId);
    setMembers((prev) =>
      prev.map((m) => (m.id === memberId ? { ...m, role: newRole } : m)),
    );
    const member = members.find((m) => m.id === memberId);
    if (member?.isYou) setRole(newRole);

    try {
      if (actor && memberId !== "self") {
        await actor.setUserWorkspaceRole(memberId, newRole);
      }
    } catch (err) {
      toast.error(toastMessage(err, "update role"));
      setMembers((prev) =>
        prev.map((m) =>
          m.id === memberId ? { ...m, role: member?.role ?? newRole } : m,
        ),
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
      const senderName = profile?.displayName ?? "A teammate";
      if (actor) {
        const result = await actor.createInvite(emailInput.trim(), senderName);
        const newToken = result.token;
        try {
          localStorage.setItem("tw_invite_token", newToken);
        } catch {
          /* ignore */
        }
        setInviteToken(newToken);
      }
      setEmailSent(true);
      setTimeout(() => {
        setEmailSent(false);
        setEmailInput("");
      }, 4000);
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
      /* ignore */
    }
    setInviteToken(newToken);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  // Tabs: Team is always visible; Invites for admins; Activity for admins
  const tabs: Array<{ id: PeopleTab; label: string; icon?: React.ReactNode }> =
    [
      { id: "team", label: "Team", icon: <Users size={13} /> },
      ...(canManagePeople
        ? [
            {
              id: "invites" as PeopleTab,
              label: "Invites",
              icon: <Mail size={13} />,
            },
          ]
        : []),
      ...(isAdmin
        ? [
            {
              id: "activity" as PeopleTab,
              label: "Activity",
              icon: <Activity size={13} />,
            },
          ]
        : []),
    ];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Tab bar + action */}
      <div
        className="flex items-center border-b border-border flex-shrink-0 px-6"
        role="tablist"
        aria-label="People sections"
      >
        <div className="flex flex-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`people-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 py-2.5 px-1 mr-5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary border-b-2 ${
                  isActive
                    ? "text-foreground border-primary"
                    : "text-muted-foreground border-transparent hover:text-foreground hover:border-border"
                }`}
                data-ocid={`people.tab.${tab.id}.button`}
              >
                {tab.icon}
                {tab.label}
              </button>
            );
          })}
        </div>
        {canManagePeople && activeTab !== "activity" && (
          <button
            type="button"
            onClick={() => setActiveTab("invites")}
            className="h-7 px-2.5 rounded-lg text-[12px] font-medium flex items-center gap-1 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-150 flex-shrink-0 mb-0.5"
            data-ocid="people.invite.header_button"
          >
            <Mail size={12} /> Invite
          </button>
        )}
      </div>

      {/* Tab: Team */}
      <div
        id="people-tab-team"
        role="tabpanel"
        aria-label="Team members"
        className="flex-1 overflow-auto p-4 md:p-6 flex flex-col gap-6"
        style={{ display: activeTab === "team" ? "flex" : "none" }}
      >
        <ReadOnlyBanner />

        {/* Role Switcher */}
        <div
          className="bg-muted/40 rounded-lg border border-border p-4"
          data-ocid="people.role_switcher.card"
        >
          <p className="text-[13px] font-semibold text-foreground mb-1">
            Preview as role
          </p>
          <p className="text-xs text-muted-foreground mb-3">
            Switch roles to see how TeamWorks looks for different team members.
          </p>
          <div className="flex flex-wrap gap-2">
            {ROLE_OPTIONS.map((opt) => {
              const isActive = role === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setRole(opt.value)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 outline-none ${
                    isActive
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-muted-foreground border-border hover:text-foreground hover:bg-accent"
                  }`}
                  data-ocid={`people.role_switcher.${opt.value}.toggle`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="h-px bg-border" />

        {/* Team Roster */}
        <div data-ocid="people.team.card">
          <div className="flex items-center gap-2 mb-3">
            <Users size={13} className="text-muted-foreground" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Team Members
            </span>
            {!loading && (
              <span className="ml-auto text-xs text-muted-foreground">
                {members.length} {members.length === 1 ? "member" : "members"}
              </span>
            )}
          </div>

          {/* Error state — reserved height, opacity-fade reveal */}
          <div className="h-10" aria-live="polite">
            <div
              className="rounded-lg border p-3 text-xs text-destructive transition-opacity duration-150"
              style={{
                background: "oklch(0.58 0.24 12 / 0.08)",
                borderColor: "oklch(0.58 0.24 12 / 0.25)",
                opacity: fetchError ? 1 : 0,
                pointerEvents: fetchError ? "auto" : "none",
              }}
              data-ocid="people.team.error_state"
            >
              {fetchError || "\u00a0"}
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col gap-3">
              {["sk-1", "sk-2", "sk-3"].map((id) => (
                <MemberSkeleton key={id} />
              ))}
            </div>
          ) : members.length === 0 ? (
            <EmptyState
              icon={<Users size={18} />}
              heading="No team members yet"
              subtext="Invite your team to get started."
              data-ocid="people.team.empty_state"
            />
          ) : (
            <div className="flex flex-col gap-3">
              {members.map((member, idx) => {
                const avatarColor =
                  AUTHOR_COLORS[member.colorIndex % AUTHOR_COLORS.length];
                const isSaving = savingRoleId === member.id;
                return (
                  <div
                    key={member.id}
                    className="bg-card border border-border rounded-lg p-4 flex items-center gap-3 hover:bg-accent transition-colors duration-150"
                    data-ocid={`people.team.item.${idx + 1}`}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-[13px] flex-shrink-0"
                      style={{ background: avatarColor }}
                    >
                      {getInitials(member.name)}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">
                        {member.name}
                        {member.isYou && (
                          <span className="ml-1.5 text-[10px] px-1 py-0.5 rounded bg-muted text-muted-foreground font-normal">
                            You
                          </span>
                        )}
                      </div>
                      {member.email && member.email !== "—" ? (
                        <div className="text-xs text-muted-foreground truncate">
                          {member.email}
                        </div>
                      ) : member.joinedAt ? (
                        <div className="text-xs text-muted-foreground">
                          Joined{" "}
                          {new Date(member.joinedAt).toLocaleDateString()}
                        </div>
                      ) : null}
                    </div>

                    {canManagePeople ? (
                      <div className="flex items-center gap-2">
                        {isSaving && (
                          <span className="text-[10px] text-muted-foreground transition-opacity duration-150">
                            Saved
                          </span>
                        )}
                        <select
                          value={member.role}
                          onChange={(e) =>
                            void handleRoleChange(
                              member.id,
                              e.target.value as TeamRole,
                            )
                          }
                          className="text-xs text-muted-foreground cursor-pointer hover:text-foreground transition-colors duration-150 border border-border rounded-md bg-background px-2 py-1 outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          data-ocid={`people.team.item.role.select.${idx + 1}`}
                        >
                          {ROLE_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <BadgeChip
                        variant={`role-${member.role}` as `role-${TeamRole}`}
                        className="ml-auto"
                      >
                        {member.role.charAt(0).toUpperCase() +
                          member.role.slice(1)}
                      </BadgeChip>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Tab: Invites */}
      {canManagePeople && (
        <div
          id="people-tab-invites"
          role="tabpanel"
          aria-label="Invite team members"
          className="flex-1 overflow-auto p-4 md:p-6 flex flex-col gap-6"
          style={{ display: activeTab === "invites" ? "flex" : "none" }}
          data-ocid="people.invite.card"
        >
          <div
            id="people-invite-section"
            className="bg-muted/40 rounded-lg p-4 flex flex-col gap-3"
          >
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Invite Team Members
            </p>

            {/* Invite by email */}
            <div className="flex flex-col gap-2">
              <div className="flex gap-2">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    setEmailError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") void handleSendInvite();
                  }}
                  placeholder="colleague@company.com"
                  className="flex-1 h-9 px-3 text-[13px] border border-input rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 bg-background transition-colors duration-150"
                  data-ocid="people.invite.input"
                  disabled={sending}
                />
                <button
                  type="button"
                  onClick={() => void handleSendInvite()}
                  disabled={!emailInput.trim() || sending}
                  className="h-9 px-4 rounded-lg text-[13px] font-medium flex items-center gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-150 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                  data-ocid="people.invite.submit_button"
                >
                  {sending ? (
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Send size={13} />
                  )}
                  Send Invite
                </button>
              </div>
              {emailError && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="people.invite.error_state"
                >
                  {emailError}
                </p>
              )}
              {/* Reserve space — no layout shift */}
              <p
                className="text-xs transition-opacity duration-150 ease"
                style={{
                  opacity: emailSent ? 1 : 0,
                  minHeight: "1em",
                  color: "oklch(0.55 0.19 160)",
                }}
                data-ocid="people.invite.success_state"
                aria-live="polite"
              >
                {emailSent
                  ? `Invite link ready for ${emailInput || "that address"} — share the link below`
                  : "\u00a0"}
              </p>
            </div>

            {/* Invite link */}
            <div
              className="bg-card border border-border rounded-lg p-3 flex items-center gap-2"
              data-ocid="people.invite_link.card"
            >
              <span className="flex-1 text-sm font-mono text-muted-foreground truncate">
                {inviteLink}
              </span>

              <Button
                size="sm"
                variant="outline"
                className="h-7 flex-shrink-0 text-xs min-w-[60px] relative"
                onClick={() => void handleCopyLink()}
                data-ocid="people.invite_link.copy_button"
              >
                <Copy size={12} className="mr-1" />
                <span
                  className="transition-opacity duration-150 ease absolute inset-0 flex items-center justify-center"
                  style={{ opacity: copied ? 1 : 0 }}
                  aria-live="polite"
                >
                  Copied!
                </span>
                <span
                  className="transition-opacity duration-150 ease"
                  style={{ opacity: copied ? 0 : 1 }}
                >
                  Copy
                </span>
              </Button>

              <Button
                size="sm"
                variant="outline"
                className="h-7 flex-shrink-0"
                onClick={handleRegenerateLink}
                title="Generate new invite link"
                aria-label="Generate new invite link"
                data-ocid="people.invite_link.regenerate_button"
              >
                <RefreshCw size={12} />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Share this link with your team. Anyone with it can join as a
              Member.
            </p>
          </div>
        </div>
      )}

      {/* Tab: Activity (Audit Log) — admin+ only */}
      {isAdmin && (
        <div
          id="people-tab-activity"
          role="tabpanel"
          aria-label="Team activity log"
          className="flex-1 overflow-auto"
          style={{ display: activeTab === "activity" ? "block" : "none" }}
          data-ocid="people.activity.panel"
        >
          {/* Section header */}
          <div className="px-6 py-4 border-b border-border flex items-center gap-2">
            <Activity size={13} className="text-muted-foreground" />
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Team Activity
            </span>
          </div>
          <AuditLogTab />
        </div>
      )}
    </div>
  );
}
