import { APP_COLORS } from "../utils/appColors";

export type SaveStatus = "idle" | "saving" | "saved" | "error";

// Error uses tasks color (red), saved uses sheets color (green), saving uses muted text
const STATUS_COLORS: Record<Exclude<SaveStatus, "idle">, string> = {
  error: APP_COLORS.tasks, // oklch red
  saved: APP_COLORS.sheets, // oklch green
  saving: "var(--muted-foreground)",
};

export function SaveIndicator({ status }: { status: SaveStatus }) {
  return (
    <div className="w-[80px] flex items-center justify-end flex-shrink-0">
      <span
        className="text-[11px] font-medium transition-opacity duration-200 ease"
        style={{
          opacity: status === "idle" ? 0 : 1,
          color: status === "idle" ? undefined : STATUS_COLORS[status],
        }}
      >
        {status === "saving"
          ? "Saving\u2026"
          : status === "saved"
            ? "Saved"
            : status === "error"
              ? "Error"
              : ""}
      </span>
    </div>
  );
}
