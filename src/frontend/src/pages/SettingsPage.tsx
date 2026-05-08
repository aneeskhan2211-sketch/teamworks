/**
 * SettingsPage — stub page for workspace settings.
 * Settings are currently surfaced via the UserSettings panel (sidebar overlay).
 * This page provides a direct URL target and will be expanded in a future sprint.
 */
import { Settings } from "lucide-react";
import { useWorkspace } from "../context/WorkspaceContext";

export default function SettingsPage() {
  const { setSettingsPanelOpen } = useWorkspace();

  return (
    <div className="h-full flex flex-col items-center justify-center bg-background gap-4 p-8">
      <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
        <Settings size={22} className="text-muted-foreground" />
      </div>
      <div className="text-center space-y-1 max-w-xs">
        <p className="text-sm text-muted-foreground">
          Manage your profile, workspace, and notification preferences.
        </p>
      </div>
      <button
        type="button"
        onClick={() => setSettingsPanelOpen(true)}
        className="text-sm text-primary underline underline-offset-4 hover:opacity-80 transition-opacity duration-150"
        data-ocid="settings.open-panel"
      >
        Open Settings
      </button>
    </div>
  );
}
