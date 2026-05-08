export const APP_COLORS: Record<string, string> = {
  documents: "oklch(0.52 0.2 250)",
  sheets: "oklch(0.55 0.19 160)",
  presentations: "oklch(0.62 0.22 35)",
  notes: "oklch(0.68 0.19 70)",
  tasks: "oklch(0.58 0.24 12)",
  calendar: "oklch(0.58 0.18 220)",
  chat: "oklch(0.54 0.22 290)",
  projects: "oklch(0.52 0.22 270)",
  activity: "oklch(0.58 0.04 264)",
  people: "oklch(0.58 0.18 195)",
  home: "oklch(0.52 0.2 250)",
};

// WCAG AA: badge text must meet 4.5:1 on the badge bg (which is ~15% opacity over card/white).
// Using darker text shades (L ≤ 0.38) to guarantee contrast on the near-white blended surface.
export const ROLE_BADGE_COLORS: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  owner: {
    bg: "oklch(0.52 0.22 270 / 0.15)",
    text: "oklch(0.32 0.18 270)",
    border: "oklch(0.52 0.22 270 / 0.35)",
  },
  admin: {
    bg: "oklch(0.58 0.24 12 / 0.15)",
    text: "oklch(0.36 0.20 12)",
    border: "oklch(0.58 0.24 12 / 0.35)",
  },
  member: {
    bg: "oklch(0.52 0.18 250 / 0.15)",
    text: "oklch(0.32 0.16 250)",
    border: "oklch(0.52 0.18 250 / 0.35)",
  },
  viewer: {
    bg: "oklch(0.55 0.04 264 / 0.15)",
    text: "oklch(0.35 0.04 264)",
    border: "oklch(0.55 0.04 264 / 0.35)",
  },
};

export const AUTHOR_COLORS: string[] = [
  "oklch(0.52 0.18 250)", // blue (you)
  "oklch(0.55 0.19 160)", // green
  "oklch(0.62 0.22 35)", // orange
  "oklch(0.54 0.22 290)", // purple
  "oklch(0.68 0.19 70)", // yellow
  "oklch(0.58 0.18 220)", // teal
];

export const PRESENCE_COLORS: string[] = [
  "oklch(0.52 0.18 250)",
  "oklch(0.55 0.19 160)",
  "oklch(0.62 0.22 35)",
  "oklch(0.54 0.22 290)",
];

export const MUTED_COLOR = "oklch(0.89 0.008 247)";
export const MUTED_TEXT_COLOR = "oklch(0.55 0.04 264)";

// Static background tokens (safe to use before CSS vars resolve, e.g. App.tsx loading splash)
export const STATIC_BG_DARK = "oklch(0.15 0.02 264)";
export const STATIC_SIDEBAR_BG = "oklch(0.12 0.018 264)";

// Priority colors — single source of truth for TasksPage and BadgeChip
// WCAG AA: text on the 12% opacity bg needs 4.5:1 — using L≤0.40 text shades.
export const PRIORITY_COLORS: Record<
  string,
  { bg: string; text: string; label: string }
> = {
  high: {
    bg: "oklch(0.58 0.24 12 / 0.12)",
    text: "oklch(0.38 0.20 12)",
    label: "High",
  },
  medium: {
    bg: "oklch(0.62 0.22 35 / 0.12)",
    text: "oklch(0.40 0.18 35)",
    label: "Medium",
  },
  low: {
    bg: "oklch(0.55 0.19 160 / 0.12)",
    text: "oklch(0.35 0.16 160)",
    label: "Low",
  },
};

// Category accent colors for NotesPage
export const CATEGORY_COLORS: Record<string, string> = {
  decisions: "oklch(0.54 0.22 290)",
  meetings: "oklch(0.58 0.18 220)",
  references: "oklch(0.55 0.19 160)",
  general: "oklch(0.58 0.04 264)",
  archived: "oklch(0.80 0.01 264)",
};

// Event colors for CalendarPage
export const EVENT_COLORS: string[] = [
  "oklch(0.52 0.18 250)",
  "oklch(0.55 0.19 160)",
  "oklch(0.58 0.24 12)",
  "oklch(0.62 0.22 35)",
  "oklch(0.54 0.22 290)",
  "oklch(0.58 0.18 220)",
  "oklch(0.68 0.19 70)",
];

// Fallback color when a category key is not found
export const CATEGORY_FALLBACK = "oklch(0.58 0.04 264)";

// Pin accent colors for NotesPage
export const PIN_COLOR = "oklch(0.68 0.19 70)";
export const PIN_BG = "oklch(0.97 0.02 70)";
export const PIN_LABEL_COLOR = "oklch(0.58 0.16 70)";

// Task status column colors for TasksPage
export const TASK_STATUS_COLORS: Record<string, string> = {
  todo: "oklch(0.60 0.04 264)",
  inProgress: "oklch(0.62 0.22 35)",
  done: "oklch(0.55 0.19 160)",
};

// Subtask progress colors for TasksPage
export const SUBTASK_DONE_COLOR = "oklch(0.55 0.19 160)";
export const SUBTASK_DONE_COLOR_FAINT = "oklch(0.55 0.19 160 / 0.12)";
export const SUBTASK_IN_PROGRESS_COLOR = "oklch(0.52 0.18 250)";
export const SUBTASK_COUNTER_BG = "oklch(0.89 0.008 247)";
export const SUBTASK_COUNTER_COLOR = "oklch(0.55 0.04 264)";

// Selection / overdue highlight colors for TasksPage cards
export const SELECTION_BORDER_COLOR = "oklch(0.52 0.18 250 / 0.6)";
export const OVERDUE_BORDER_COLOR = "oklch(0.58 0.24 12 / 0.4)";
export const SELECTION_FILL_COLOR = "oklch(0.52 0.18 250)";

// Document template accent colors for DocumentsPage
export const DOCUMENT_TEMPLATE_ACCENT: Record<string, string> = {
  Proposal: "oklch(0.52 0.2 250)",
  Report: "oklch(0.55 0.19 160)",
  "Meeting Notes": "oklch(0.62 0.22 35)",
  Contract: "oklch(0.54 0.22 290)",
  General: "oklch(0.58 0.04 264)",
};

// Document template fallback color
export const DOCUMENT_TEMPLATE_FALLBACK = "oklch(0.58 0.04 264)";

// Chat channel panel background colors
export const CHAT_PANEL_BG = "oklch(0.22 0.018 264)";
export const CHAT_PANEL_BORDER = "oklch(0.28 0.02 264)";

// Slide background swatches for PresentationsPage
export const SLIDE_BG_SWATCHES: { label: string; color: string }[] = [
  { label: "Blue", color: "oklch(0.52 0.18 250)" },
  { label: "Purple", color: "oklch(0.52 0.22 270)" },
  { label: "Green", color: "oklch(0.55 0.19 160)" },
  { label: "Orange", color: "oklch(0.62 0.22 35)" },
  { label: "Red", color: "oklch(0.58 0.24 12)" },
  { label: "Teal", color: "oklch(0.58 0.18 195)" },
  { label: "Slate", color: "oklch(0.28 0.015 264)" },
  { label: "Charcoal", color: "oklch(0.18 0.012 264)" },
];

// Slide selected border / indicator color
export const SLIDE_SELECTED_COLOR = "oklch(0.52 0.18 250)";

// Seed project palette for ProjectsPage
export const PROJECT_SEED_COLORS: string[] = [
  "oklch(0.52 0.2 250)",
  "oklch(0.55 0.19 160)",
  "oklch(0.58 0.24 12)",
  "oklch(0.54 0.22 290)",
];

// Slide panel state backgrounds
export const SLIDE_DRAG_OVER_BG = "oklch(0.93 0.08 160 / 0.2)";
export const SLIDE_ACTIVE_BG = "oklch(0.93 0.04 250 / 0.15)";
