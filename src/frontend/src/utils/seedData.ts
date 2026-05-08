// Seed data for TeamWorks — realistic sample content

export interface SeedProject {
  id: string;
  name: string;
  description: string;
  color: string;
  progress: number;
  dueDate: string;
  itemCount: number;
}

export interface SeedFile {
  id: string;
  type: "document" | "sheet" | "note" | "task" | "presentation";
  title: string;
  updatedAt: string;
  shared: boolean;
  author: string;
}

export interface SeedSubtask {
  id: string;
  title: string;
  done: boolean;
}

export interface SeedTask {
  id: string;
  boardId: string;
  title: string;
  description?: string;
  status: "todo" | "inProgress" | "done";
  priority: "low" | "medium" | "high";
  assignee?: string;
  dueDate?: string;
  labels?: string[];
  subtasks?: SeedSubtask[];
}

export interface SeedChatMessage {
  id: string;
  channelId: string;
  content: string;
  authorName: string;
  timestamp: string;
}

export const SEED_PROJECTS: SeedProject[] = [
  {
    id: "proj-1",
    name: "Product Launch",
    description: "Q2 product launch for the core platform",
    color: "#3B82F6",
    progress: 65,
    dueDate: "Apr 30, 2026",
    itemCount: 14,
  },
  {
    id: "proj-2",
    name: "Design System",
    description: "Unified component library and brand guidelines",
    color: "#22C55E",
    progress: 40,
    dueDate: "May 15, 2026",
    itemCount: 8,
  },
  {
    id: "proj-3",
    name: "Q2 Planning",
    description: "Strategic objectives and quarterly roadmap",
    color: "#F43F5E",
    progress: 20,
    dueDate: "Apr 10, 2026",
    itemCount: 6,
  },
  {
    id: "proj-shared",
    name: "Shared",
    description: "Team guidelines, templates, and reference documents",
    color: "#8B5CF6",
    progress: 80,
    dueDate: "Ongoing",
    itemCount: 12,
  },
];

export const SEED_FILES: SeedFile[] = [
  {
    id: "file-1",
    type: "document",
    title: "Product Requirements Document",
    updatedAt: "2 hours ago",
    shared: true,
    author: "You",
  },
  {
    id: "file-2",
    type: "sheet",
    title: "Q2 Budget Tracker",
    updatedAt: "Yesterday",
    shared: false,
    author: "You",
  },
  {
    id: "file-3",
    type: "note",
    title: "Design System Decision Log",
    updatedAt: "2 days ago",
    shared: false,
    author: "You",
  },
  {
    id: "file-4",
    type: "task",
    title: "Sprint 12 Board",
    updatedAt: "3 days ago",
    shared: false,
    author: "You",
  },
  {
    id: "file-5",
    type: "presentation",
    title: "Investor Update — April 2026",
    updatedAt: "4 days ago",
    shared: true,
    author: "You",
  },
  {
    id: "file-6",
    type: "document",
    title: "Onboarding Guide for New Members",
    updatedAt: "1 week ago",
    shared: false,
    author: "You",
  },
];

export const SEED_TASKS: SeedTask[] = [
  // To Do
  {
    id: "task-1",
    boardId: "board-1",
    title: "Set up CI/CD pipeline for staging",
    description:
      "Configure GitHub Actions for automated testing and deployment",
    status: "todo",
    priority: "high",
    assignee: "Alex Chen",
    dueDate: "Apr 15, 2026",
    labels: ["infra", "devops"],
    subtasks: [
      {
        id: "st-1-1",
        title: "Create GitHub Actions workflow file",
        done: true,
      },
      {
        id: "st-1-2",
        title: "Configure staging environment secrets",
        done: false,
      },
      {
        id: "st-1-3",
        title: "Test deployment pipeline end-to-end",
        done: false,
      },
    ],
  },
  {
    id: "task-2",
    boardId: "board-1",
    title: "Write API documentation",
    description: "Document all public endpoints with examples",
    status: "todo",
    priority: "medium",
    dueDate: "Apr 20, 2026",
    labels: ["docs"],
    subtasks: [
      { id: "st-2-1", title: "List all public endpoints", done: true },
      { id: "st-2-2", title: "Write request/response examples", done: false },
    ],
  },
  {
    id: "task-3",
    boardId: "board-1",
    title: "User research interviews — 5 participants",
    status: "todo",
    priority: "low",
    assignee: "Maya Patel",
    labels: ["research"],
  },
  // In Progress
  {
    id: "task-4",
    boardId: "board-1",
    title: "Implement authentication flow",
    description: "Internet Identity integration with session management",
    status: "inProgress",
    priority: "high",
    assignee: "Jordan Lee",
    dueDate: "Apr 10, 2026",
    labels: ["auth", "backend"],
    subtasks: [
      { id: "st-4-1", title: "Integrate Internet Identity SDK", done: true },
      { id: "st-4-2", title: "Implement session refresh logic", done: true },
      { id: "st-4-3", title: "Add logout and token revocation", done: false },
      { id: "st-4-4", title: "Write integration tests", done: false },
    ],
  },
  {
    id: "task-5",
    boardId: "board-1",
    title: "Design new dashboard components",
    status: "inProgress",
    priority: "medium",
    assignee: "Sam Rivera",
    labels: ["design"],
    subtasks: [
      { id: "st-5-1", title: "Create Figma component library", done: true },
      { id: "st-5-2", title: "Build stat card component", done: false },
      { id: "st-5-3", title: "Build activity feed component", done: false },
    ],
  },
  // Done
  {
    id: "task-6",
    boardId: "board-1",
    title: "Project kickoff meeting",
    description: "Align all stakeholders on Q2 goals and timelines",
    status: "done",
    priority: "high",
    labels: ["planning"],
    subtasks: [
      { id: "st-6-1", title: "Prepare agenda", done: true },
      { id: "st-6-2", title: "Send calendar invites", done: true },
      { id: "st-6-3", title: "Record meeting notes", done: true },
    ],
  },
];

export const SEED_CHAT_MESSAGES: SeedChatMessage[] = [
  {
    id: "msg-1",
    channelId: "general",
    content: "Good morning everyone! Ready to crush Q2? 🚀",
    authorName: "Alex Chen",
    timestamp: "9:02 AM",
  },
  {
    id: "msg-2",
    channelId: "general",
    content:
      "Morning! Just pushed the new auth changes. Can someone review the PR?",
    authorName: "Jordan Lee",
    timestamp: "9:15 AM",
  },
  {
    id: "msg-3",
    channelId: "general",
    content: "On it! Also, design sync at 2pm today, don't forget 📅",
    authorName: "Maya Patel",
    timestamp: "9:18 AM",
  },
  {
    id: "msg-4",
    channelId: "general",
    content:
      "The new dashboard mockups look great. Sharing the Figma link shortly.",
    authorName: "Sam Rivera",
    timestamp: "10:30 AM",
  },
  {
    id: "msg-5",
    channelId: "general",
    content:
      "Budget tracker is updated for Q2. Check the Sheets file when you get a chance.",
    authorName: "Alex Chen",
    timestamp: "11:45 AM",
  },
];

export const SEED_NOTES = [
  {
    id: "note-1",
    title: "Design System Decision Log",
    category: "decisions",
    content:
      "## Color System\n\nDecided to use OKLCH color space for all tokens. Rationale: better perceptual uniformity, easier to reason about lightness...\n\n## Typography\n\nChose Plus Jakarta Sans as primary typeface. Geometric sans-serif with excellent legibility at small sizes.",
    updatedAt: "2 days ago",
    pinned: true,
    tags: ["design", "system"],
  },
  {
    id: "note-2",
    title: "Weekly Team Recap — W14",
    category: "meetings",
    content:
      "## Wins\n- Shipped auth integration\n- Completed user research round 1\n\n## Challenges\n- Staging environment stability issues\n\n## Next Week\n- Dashboard component implementation\n- API documentation sprint",
    updatedAt: "3 days ago",
    pinned: false,
    tags: ["weekly", "team"],
  },
  {
    id: "note-3",
    title: "How to Set Up Local Development",
    category: "references",
    content:
      "## Prerequisites\n- Node.js 20+\n- DFX 0.24+\n- pnpm 9+\n\n## Steps\n1. Clone the repo\n2. Run `pnpm install`\n3. Run `dfx start --background`\n4. Run `dfx deploy`\n5. Run `pnpm dev`",
    updatedAt: "1 week ago",
    pinned: false,
    tags: ["setup", "dev"],
  },
];

export interface UserProfile {
  displayName: string;
  useCase: "team-admin" | "team-member" | "solo";
  workspaceName?: string;
  role: "owner" | "admin" | "member" | "viewer";
}

export const DEFAULT_PROFILE: UserProfile = {
  displayName: "You",
  useCase: "team-admin",
  workspaceName: "TeamWorks Workspace",
  role: "owner",
};

export function getStoredProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem("tw_user_profile");
    if (!raw) return null;
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export function setStoredProfile(profile: UserProfile): void {
  localStorage.setItem("tw_user_profile", JSON.stringify(profile));
}

export function isOnboardingComplete(): boolean {
  return localStorage.getItem("tw_onboarding_complete") === "true";
}

export function setOnboardingComplete(): void {
  localStorage.setItem("tw_onboarding_complete", "true");
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
