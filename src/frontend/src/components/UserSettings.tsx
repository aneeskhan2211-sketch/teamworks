import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { AlertTriangle, X } from "lucide-react";
import { useState } from "react";
import { useRole } from "../context/RoleContext";
import { useWorkspace } from "../context/WorkspaceContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { APP_COLORS } from "../utils/appColors";
import { loadPersisted, savePersisted } from "../utils/persist";
import {
  getInitials,
  getStoredProfile,
  setStoredProfile,
} from "../utils/seedData";
import { AuditLogTab } from "./AuditLogTab";

interface NotificationPrefs {
  chatMessages: boolean;
  taskAssignments: boolean;
}

const DEFAULT_NOTIF_PREFS: NotificationPrefs = {
  chatMessages: true,
  taskAssignments: true,
};

type SettingsTab = "profile" | "audit";

export default function UserSettings() {
  const { setSettingsPanelOpen } = useWorkspace();
  const { clear } = useInternetIdentity();
  const { canDeleteWorkspace, isAdmin } = useRole();
  const profile = getStoredProfile();
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  const [displayName, setDisplayName] = useState(profile?.displayName ?? "");
  const [workspaceName, setWorkspaceName] = useState(
    profile?.workspaceName ?? "",
  );
  const [notifPrefs, setNotifPrefs] = useState<NotificationPrefs>(() =>
    loadPersisted("tw_notification_prefs", DEFAULT_NOTIF_PREFS),
  );
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!profile) return;
    setStoredProfile({ ...profile, displayName, workspaceName });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const updateNotifPref = (key: keyof NotificationPrefs, value: boolean) => {
    const next = { ...notifPrefs, [key]: value };
    setNotifPrefs(next);
    savePersisted("tw_notification_prefs", next);
  };

  const initials = getInitials(displayName || "U");
  const primaryColor = APP_COLORS.home;

  const tabs: Array<{ id: SettingsTab; label: string }> = [
    { id: "profile", label: "Profile" },
    ...(isAdmin ? [{ id: "audit" as SettingsTab, label: "Audit Log" }] : []),
  ];

  return (
    <div
      className="h-full flex flex-col border-l border-border bg-card flex-shrink-0"
      style={{ width: "320px" }}
      data-ocid="settings.panel"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-border flex-shrink-0">
        <span className="font-semibold text-sm text-foreground">Settings</span>
        <button
          type="button"
          onClick={() => setSettingsPanelOpen(false)}
          className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground transition-opacity duration-200 ease focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          aria-label="Close settings"
          data-ocid="settings.close.button"
        >
          <X size={14} />
        </button>
      </div>

      {/* Tabs — only render bar if more than one tab */}
      {tabs.length > 1 && (
        <div
          className="flex border-b border-border flex-shrink-0"
          role="tablist"
          aria-label="Settings sections"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`settings-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2.5 text-[12px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary border-b-2 ${
                  isActive
                    ? "text-foreground border-primary"
                    : "text-muted-foreground border-transparent hover:text-foreground hover:border-border"
                }`}
                data-ocid={`settings.tab.${tab.id}.button`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Tab: Profile */}
      <div
        id="settings-tab-profile"
        role="tabpanel"
        className="flex flex-col flex-1 overflow-hidden"
        style={{ display: activeTab === "profile" ? "flex" : "none" }}
        aria-label="Profile settings"
      >
        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Avatar */}
          <div className="flex flex-col items-center gap-3">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-semibold"
              style={{ background: primaryColor }}
            >
              {initials}
            </div>
            <div className="text-center">
              <div className="font-semibold text-foreground text-sm">
                {displayName || "User"}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                {profile?.useCase ?? ""}
              </div>
            </div>
          </div>

          {/* Display name */}
          <div>
            <Label className="text-xs text-muted-foreground uppercase tracking-wide mb-2 block">
              Display Name
            </Label>
            <Input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="h-9 text-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              data-ocid="settings.display_name.input"
            />
          </div>

          {/* Use case */}
          <div>
            <Label className="text-xs text-muted-foreground uppercase tracking-wide mb-2 block">
              Use Case
            </Label>
            <div className="h-9 px-3 rounded-md border border-border bg-muted/40 flex items-center text-sm text-muted-foreground">
              {profile?.useCase === "team-admin"
                ? "Team Admin"
                : profile?.useCase === "solo"
                  ? "Solo"
                  : "Team Member"}
            </div>
          </div>

          {/* Workspace name */}
          <div>
            <Label className="text-xs text-muted-foreground uppercase tracking-wide mb-2 block">
              Workspace
            </Label>
            <Input
              value={workspaceName}
              onChange={(e) => setWorkspaceName(e.target.value)}
              className="h-9 text-sm focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              placeholder="Workspace name"
              data-ocid="settings.workspace_name.input"
            />
          </div>

          {/* Notifications */}
          <div>
            <Label className="text-xs text-muted-foreground uppercase tracking-wide mb-3 block">
              Notifications
            </Label>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="notif-chat"
                  className="text-sm text-foreground cursor-pointer select-none"
                >
                  New chat messages
                </label>
                <Switch
                  id="notif-chat"
                  checked={notifPrefs.chatMessages}
                  onCheckedChange={(v) => updateNotifPref("chatMessages", v)}
                  data-ocid="settings.chat_notifications.switch"
                />
              </div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="notif-tasks"
                  className="text-sm text-foreground cursor-pointer select-none"
                >
                  Task assignments
                </label>
                <Switch
                  id="notif-tasks"
                  checked={notifPrefs.taskAssignments}
                  onCheckedChange={(v) => updateNotifPref("taskAssignments", v)}
                  data-ocid="settings.task_notifications.switch"
                />
              </div>
            </div>
          </div>

          {/* Danger Zone — owner only */}
          {canDeleteWorkspace && (
            <div
              className="rounded-lg border p-4 space-y-3"
              style={{ borderColor: "oklch(0.80 0.10 12)" }}
              data-ocid="settings.danger_zone.panel"
            >
              <div className="flex items-center gap-2">
                <AlertTriangle
                  size={14}
                  className="text-destructive flex-shrink-0"
                />
                <span className="font-semibold text-sm text-destructive">
                  Danger Zone
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                This will permanently delete all your data. This cannot be
                undone.
              </p>
              <Button
                variant="outline"
                className="w-full h-9 text-sm font-medium text-destructive border-destructive/40 hover:bg-destructive/5 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                data-ocid="settings.delete_workspace.delete_button"
              >
                Delete Workspace
              </Button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border space-y-2 flex-shrink-0">
          <Button
            onClick={handleSave}
            className="w-full h-9 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-opacity duration-200 ease"
            style={{
              background: saved ? APP_COLORS.sheets : primaryColor,
              color: "white",
            }}
            data-ocid="settings.save.button"
          >
            {saved ? "Saved!" : "Save Changes"}
          </Button>
          <Button
            variant="outline"
            onClick={clear}
            className="w-full h-9 text-sm font-medium text-destructive border-destructive/30 hover:bg-destructive/5 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            data-ocid="settings.signout.button"
          >
            Sign Out
          </Button>
        </div>
      </div>

      {/* Tab: Audit Log */}
      {isAdmin && (
        <div
          id="settings-tab-audit"
          role="tabpanel"
          className="flex-1 overflow-y-auto"
          style={{ display: activeTab === "audit" ? "block" : "none" }}
          aria-label="Audit log"
          data-ocid="settings.audit_log.panel"
        >
          <AuditLogTab compact />
        </div>
      )}
    </div>
  );
}
