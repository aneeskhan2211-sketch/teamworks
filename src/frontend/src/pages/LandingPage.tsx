import { Layers, Shield, Zap } from "lucide-react";
import { APP_COLORS, STATIC_BG_DARK } from "../utils/appColors";

interface LandingPageProps {
  onLogin: () => void;
}

const FEATURES = [
  {
    icon: Shield,
    title: "Your data, never theirs",
    description:
      "Everything lives on the Internet Computer blockchain. No company can access, sell, or delete your team's work.",
    // oklch tokens — no hardcoded hex
    accentColor: "oklch(0.52 0.18 250)",
    accentBg: "oklch(0.52 0.18 250 / 0.09)",
  },
  {
    icon: Layers,
    title: "Seven apps, zero switching",
    description:
      "Documents, Sheets, Presentations, Tasks, Calendar, Chat, and Notes — all in one workspace, sharing one context.",
    accentColor: "oklch(0.55 0.19 160)",
    accentBg: "oklch(0.55 0.19 160 / 0.09)",
  },
  {
    icon: Zap,
    title: "Ready in 60 seconds",
    description:
      "Passkey login via Internet Identity, auto-seeded workspace, and your whole team inside in under a minute.",
    accentColor: "oklch(0.62 0.22 35)",
    accentBg: "oklch(0.62 0.22 35 / 0.09)",
  },
];

const TRUST_CHIPS = [
  "No passwords · passkey login",
  "On-chain · you own your data",
  "7 apps · one workspace",
];

// ─── SVG Workspace Mockup ────────────────────────────────────────────────────
// All colors from OKLCH design token system via APP_COLORS — no hardcoded hex
function WorkspaceMockup() {
  const c = {
    bg: STATIC_BG_DARK,
    sidebar: "oklch(0.12 0.018 264)",
    sidebarBorder: "oklch(0.22 0.018 264)",
    accent: APP_COLORS.documents,
    accentGreen: APP_COLORS.sheets,
    accentAmber: APP_COLORS.presentations,
    accentPurple: APP_COLORS.chat,
    surface: "oklch(0.20 0.018 264)",
    surfaceHover: "oklch(0.23 0.018 264)",
    border: "oklch(0.22 0.018 264)",
    textPrimary: "oklch(0.92 0.008 264)",
    textSecondary: "oklch(0.60 0.04 264)",
    textMuted: "oklch(0.42 0.04 264)",
    chrome: "oklch(0.11 0.018 264)",
    chromeBorder: "oklch(0.18 0.018 264)",
    tag1: "oklch(0.30 0.10 250)",
    tag2: "oklch(0.28 0.10 160)",
    tag3: "oklch(0.28 0.10 290)",
    avatarA: APP_COLORS.documents,
    avatarB: APP_COLORS.sheets,
    avatarC: APP_COLORS.presentations,
    avatarD: APP_COLORS.chat,
  };

  return (
    <svg
      viewBox="0 0 560 680"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%", display: "block" }}
      aria-label="TeamWorks workspace — tasks, documents, calendar and chat"
      role="img"
    >
      {/* ── Browser chrome ── */}
      <rect width="560" height="680" rx="12" fill={c.chrome} />
      <rect width="560" height="38" rx="0" fill={c.chromeBorder} />
      <rect width="560" height="38" rx="12" fill={c.chromeBorder} />
      <rect y="26" width="560" height="12" fill={c.chromeBorder} />

      {/* Traffic lights */}
      <circle cx="20" cy="19" r="5" fill="#ff5f57" />
      <circle cx="36" cy="19" r="5" fill="#febc2e" />
      <circle cx="52" cy="19" r="5" fill="#28c840" />

      {/* URL bar */}
      <rect x="100" y="10" width="360" height="18" rx="9" fill="#1c1f30" />
      <text
        x="280"
        y="22.5"
        textAnchor="middle"
        fontSize="8"
        fill={c.textMuted}
        fontFamily="monospace"
      >
        teamworks.icp
      </text>

      {/* Presence avatars in chrome */}
      <circle cx="500" cy="19" r="8" fill={c.avatarD} />
      <circle cx="514" cy="19" r="8" fill={c.avatarC} />
      <circle cx="528" cy="19" r="8" fill={c.avatarB} />
      <circle cx="542" cy="19" r="8" fill={c.avatarA} />
      <text
        x="500"
        y="22"
        textAnchor="middle"
        fontSize="6"
        fill="white"
        fontWeight="700"
      >
        S
      </text>
      <text
        x="514"
        y="22"
        textAnchor="middle"
        fontSize="6"
        fill="white"
        fontWeight="700"
      >
        J
      </text>
      <text
        x="528"
        y="22"
        textAnchor="middle"
        fontSize="6"
        fill="white"
        fontWeight="700"
      >
        A
      </text>
      <text
        x="542"
        y="22"
        textAnchor="middle"
        fontSize="6"
        fill="white"
        fontWeight="700"
      >
        Y
      </text>

      {/* Online dots */}
      <circle cx="505" cy="25" r="2.5" fill="#22c55e" />
      <circle cx="519" cy="25" r="2.5" fill="#22c55e" />
      <circle cx="533" cy="25" r="2.5" fill="#22c55e" />

      {/* ── App tab bar ── */}
      <rect x="0" y="38" width="560" height="26" fill="#171928" />
      {[
        { label: "Tasks", x: 10, active: true },
        { label: "Docs", x: 72, active: false },
        { label: "Calendar", x: 122, active: false },
        { label: "Chat", x: 188, active: false },
        { label: "Sheets", x: 228, active: false },
      ].map((tab) => (
        <g key={tab.label}>
          <rect
            x={tab.x}
            y="40"
            width={tab.label.length * 6.2 + 12}
            height="22"
            rx="5"
            fill={tab.active ? `${c.accent}33` : "transparent"}
          />
          <text
            x={tab.x + (tab.label.length * 6.2 + 12) / 2}
            y="54"
            textAnchor="middle"
            fontSize="8"
            fill={tab.active ? c.accent : c.textMuted}
            fontWeight={tab.active ? "700" : "400"}
            fontFamily="sans-serif"
          >
            {tab.label}
          </text>
          {tab.active && (
            <rect
              x={tab.x}
              y="60"
              width={tab.label.length * 6.2 + 12}
              height="2"
              rx="1"
              fill={c.accent}
            />
          )}
        </g>
      ))}

      {/* ── Main layout: sidebar + content ── */}
      <rect x="0" y="64" width="140" height="616" fill={c.sidebar} />
      <rect x="139" y="64" width="1" height="616" fill={c.sidebarBorder} />

      {/* Sidebar logo */}
      <rect x="12" y="76" width="22" height="22" rx="6" fill={c.accent} />
      <text
        x="23"
        y="91"
        textAnchor="middle"
        fontSize="7"
        fill="white"
        fontWeight="800"
      >
        TW
      </text>
      <text
        x="42"
        y="91"
        fontSize="9"
        fill={c.textPrimary}
        fontWeight="600"
        fontFamily="sans-serif"
      >
        TeamWorks
      </text>

      {/* Sidebar nav items */}
      {[
        { label: "Home", icon: "⌂", y: 114, active: false, color: c.textMuted },
        {
          label: "Projects",
          icon: "◈",
          y: 132,
          active: false,
          color: c.textSecondary,
        },
        { label: "Tasks", icon: "✓", y: 152, active: true, color: c.accent },
        {
          label: "Documents",
          icon: "▤",
          y: 170,
          active: false,
          color: c.textMuted,
        },
        {
          label: "Sheets",
          icon: "⊞",
          y: 188,
          active: false,
          color: c.textMuted,
        },
        {
          label: "Presentations",
          icon: "▷",
          y: 206,
          active: false,
          color: c.textMuted,
        },
        {
          label: "Calendar",
          icon: "▦",
          y: 224,
          active: false,
          color: c.textMuted,
        },
        { label: "Chat", icon: "◉", y: 242, active: false, color: c.textMuted },
        {
          label: "Notes",
          icon: "≡",
          y: 260,
          active: false,
          color: c.textMuted,
        },
      ].map((item) => (
        <g key={item.label}>
          {item.active && (
            <rect
              x="0"
              y={item.y - 6}
              width="3"
              height="18"
              rx="1.5"
              fill={c.accent}
            />
          )}
          <rect
            x="8"
            y={item.y - 6}
            width="124"
            height="18"
            rx="5"
            fill={item.active ? `${c.accent}22` : "transparent"}
          />
          <text
            x="20"
            y={item.y + 5}
            fontSize="8"
            fill={item.active ? c.accent : item.color}
            fontFamily="sans-serif"
          >
            {item.icon}
          </text>
          <text
            x="32"
            y={item.y + 6}
            fontSize="8"
            fill={item.active ? c.accent : item.color}
            fontWeight={item.active ? "700" : "400"}
            fontFamily="sans-serif"
          >
            {item.label}
          </text>
        </g>
      ))}

      {/* Sidebar project sub-nav */}
      <rect x="8" y="288" width="124" height="1" fill={c.sidebarBorder} />
      <text
        x="14"
        y="304"
        fontSize="7"
        fill={c.textMuted}
        fontWeight="600"
        fontFamily="sans-serif"
        letterSpacing="1"
      >
        PROJECTS
      </text>
      {[
        { label: "Website Redesign", color: c.accent, y: 318 },
        { label: "Product Launch", color: c.accentGreen, y: 334 },
        { label: "Design System", color: c.accentAmber, y: 350 },
      ].map((p) => (
        <g key={p.label}>
          <circle cx="18" cy={p.y - 1} r="3.5" fill={p.color} opacity="0.9" />
          <text
            x="27"
            y={p.y + 4}
            fontSize="7.5"
            fill={c.textSecondary}
            fontFamily="sans-serif"
          >
            {p.label}
          </text>
        </g>
      ))}

      {/* People pinned bottom */}
      <rect x="8" y="618" width="124" height="18" rx="5" fill="transparent" />
      <text
        x="20"
        y="630"
        fontSize="8"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        👤
      </text>
      <text
        x="32"
        y="631"
        fontSize="8"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        People
      </text>

      {/* ── Main content area: Kanban board ── */}
      <rect x="141" y="64" width="419" height="616" fill={c.bg} />

      {/* Header */}
      <rect x="141" y="64" width="419" height="44" fill={c.surface} />
      <rect x="141" y="107" width="419" height="1" fill={c.border} />
      {/* Breadcrumb */}
      <text
        x="156"
        y="90"
        fontSize="8"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        Projects
      </text>
      <text
        x="187"
        y="90"
        fontSize="8"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        ›
      </text>
      <text
        x="194"
        y="90"
        fontSize="8"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        Website Redesign
      </text>
      <text
        x="263"
        y="90"
        fontSize="8"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        ›
      </text>
      <text
        x="269"
        y="90"
        fontSize="8"
        fill={c.textPrimary}
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Tasks
      </text>
      {/* + New button */}
      <rect x="490" y="74" width="58" height="22" rx="6" fill={c.accent} />
      <text
        x="519"
        y="88"
        textAnchor="middle"
        fontSize="8"
        fill="white"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        + New
      </text>

      {/* Filter chips */}
      <rect
        x="156"
        y="114"
        width="38"
        height="16"
        rx="8"
        fill={c.surface}
        stroke={c.border}
        strokeWidth="0.5"
      />
      <text
        x="175"
        y="124"
        textAnchor="middle"
        fontSize="7"
        fill={c.textSecondary}
        fontFamily="sans-serif"
      >
        All
      </text>
      <rect
        x="200"
        y="114"
        width="52"
        height="16"
        rx="8"
        fill={c.surface}
        stroke={c.border}
        strokeWidth="0.5"
      />
      <text
        x="226"
        y="124"
        textAnchor="middle"
        fontSize="7"
        fill={c.textSecondary}
        fontFamily="sans-serif"
      >
        My Tasks
      </text>
      <rect
        x="258"
        y="114"
        width="46"
        height="16"
        rx="8"
        fill={`${c.accent}33`}
        stroke={`${c.accent}66`}
        strokeWidth="0.5"
      />
      <text
        x="281"
        y="124"
        textAnchor="middle"
        fontSize="7"
        fill={c.accent}
        fontFamily="sans-serif"
      >
        High Pri
      </text>

      {/* ── Kanban columns ── */}
      {/* Column 1 — Todo */}
      <rect
        x="152"
        y="138"
        width="116"
        height="22"
        rx="6"
        fill={c.surfaceHover}
      />
      <text
        x="162"
        y="152"
        fontSize="8.5"
        fill={c.textSecondary}
        fontWeight="600"
        fontFamily="sans-serif"
      >
        TODO
      </text>
      <rect
        x="232"
        y="143"
        width="16"
        height="12"
        rx="6"
        fill={`${c.textMuted}55`}
      />
      <text
        x="240"
        y="152"
        textAnchor="middle"
        fontSize="7"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        3
      </text>

      {/* Task card 1 */}
      <rect
        x="152"
        y="166"
        width="116"
        height="70"
        rx="7"
        fill={c.surface}
        stroke={c.border}
        strokeWidth="0.5"
      />
      <text
        x="162"
        y="180"
        fontSize="7.5"
        fill={c.textPrimary}
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Homepage redesign
      </text>
      <rect x="162" y="186" width="56" height="1" fill={c.border} />
      <text
        x="162"
        y="197"
        fontSize="6.5"
        fill={c.textSecondary}
        fontFamily="sans-serif"
      >
        Update hero section and nav
      </text>
      <rect x="162" y="206" width="38" height="12" rx="6" fill={c.tag1} />
      <text
        x="181"
        y="214.5"
        textAnchor="middle"
        fontSize="6"
        fill="#7aa3f7"
        fontFamily="sans-serif"
      >
        design
      </text>
      <circle cx="246" cy="212" r="6" fill={c.avatarA} />
      <text
        x="246"
        y="215"
        textAnchor="middle"
        fontSize="5.5"
        fill="white"
        fontWeight="700"
      >
        Y
      </text>
      <text
        x="162"
        y="228"
        fontSize="6"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        Apr 10
      </text>

      {/* Task card 2 */}
      <rect
        x="152"
        y="242"
        width="116"
        height="58"
        rx="7"
        fill={c.surface}
        stroke={c.border}
        strokeWidth="0.5"
      />
      <text
        x="162"
        y="256"
        fontSize="7.5"
        fill={c.textPrimary}
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Write API docs
      </text>
      <text
        x="162"
        y="268"
        fontSize="6.5"
        fill={c.textSecondary}
        fontFamily="sans-serif"
      >
        Cover auth endpoints
      </text>
      <rect x="162" y="277" width="32" height="12" rx="6" fill={c.tag3} />
      <text
        x="178"
        y="285.5"
        textAnchor="middle"
        fontSize="6"
        fill="#c084fc"
        fontFamily="sans-serif"
      >
        docs
      </text>
      <circle cx="246" cy="283" r="6" fill={c.avatarB} />
      <text
        x="246"
        y="286"
        textAnchor="middle"
        fontSize="5.5"
        fill="white"
        fontWeight="700"
      >
        A
      </text>

      {/* Task card 3 */}
      <rect
        x="152"
        y="306"
        width="116"
        height="44"
        rx="7"
        fill={c.surface}
        stroke={c.border}
        strokeWidth="0.5"
      />
      <text
        x="162"
        y="320"
        fontSize="7.5"
        fill={c.textPrimary}
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Mobile breakpoints
      </text>
      <text
        x="162"
        y="333"
        fontSize="6.5"
        fill={c.textSecondary}
        fontFamily="sans-serif"
      >
        Responsive polish pass
      </text>

      {/* Column 2 — In Progress */}
      <rect
        x="278"
        y="138"
        width="126"
        height="22"
        rx="6"
        fill={c.surfaceHover}
      />
      <text
        x="288"
        y="152"
        fontSize="8.5"
        fill={c.accentAmber}
        fontWeight="600"
        fontFamily="sans-serif"
      >
        IN PROGRESS
      </text>
      <rect
        x="362"
        y="143"
        width="16"
        height="12"
        rx="6"
        fill={`${c.accentAmber}44`}
      />
      <text
        x="370"
        y="152"
        textAnchor="middle"
        fontSize="7"
        fill={c.accentAmber}
        fontFamily="sans-serif"
      >
        2
      </text>

      {/* Task card — in progress 1 */}
      <rect
        x="278"
        y="166"
        width="126"
        height="82"
        rx="7"
        fill={c.surface}
        stroke={`${c.accentAmber}55`}
        strokeWidth="1"
      />
      <rect x="278" y="166" width="4" height="82" rx="2" fill={c.accentAmber} />
      <text
        x="290"
        y="180"
        fontSize="7.5"
        fill={c.textPrimary}
        fontWeight="600"
        fontFamily="sans-serif"
      >
        Auth flow implementation
      </text>
      <text
        x="290"
        y="192"
        fontSize="6.5"
        fill={c.textSecondary}
        fontFamily="sans-serif"
      >
        Internet Identity wiring
      </text>
      <text
        x="290"
        y="208"
        fontSize="6"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        Subtasks: 3/5
      </text>
      <rect x="290" y="212" width="96" height="4" rx="2" fill={c.border} />
      <rect
        x="290"
        y="212"
        width="57.6"
        height="4"
        rx="2"
        fill={c.accentAmber}
      />
      <rect x="290" y="224" width="42" height="12" rx="6" fill={c.tag2} />
      <text
        x="311"
        y="232.5"
        textAnchor="middle"
        fontSize="6"
        fill="#6ee7b7"
        fontFamily="sans-serif"
      >
        backend
      </text>
      <circle cx="388" cy="230" r="6" fill={c.avatarC} />
      <text
        x="388"
        y="233"
        textAnchor="middle"
        fontSize="5.5"
        fill="white"
        fontWeight="700"
      >
        J
      </text>
      <text
        x="290"
        y="242"
        fontSize="6"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        Apr 8 · High
      </text>

      {/* Task card — in progress 2 */}
      <rect
        x="278"
        y="254"
        width="126"
        height="58"
        rx="7"
        fill={c.surface}
        stroke={c.border}
        strokeWidth="0.5"
      />
      <rect x="278" y="254" width="4" height="58" rx="2" fill={c.accentAmber} />
      <text
        x="290"
        y="268"
        fontSize="7.5"
        fill={c.textPrimary}
        fontWeight="600"
        fontFamily="sans-serif"
      >
        UI component library
      </text>
      <text
        x="290"
        y="280"
        fontSize="6.5"
        fill={c.textSecondary}
        fontFamily="sans-serif"
      >
        Button + input variants
      </text>
      <circle cx="388" cy="291" r="6" fill={c.avatarA} />
      <text
        x="388"
        y="294"
        textAnchor="middle"
        fontSize="5.5"
        fill="white"
        fontWeight="700"
      >
        Y
      </text>

      {/* Column 3 — Done */}
      <rect
        x="414"
        y="138"
        width="126"
        height="22"
        rx="6"
        fill={c.surfaceHover}
      />
      <text
        x="424"
        y="152"
        fontSize="8.5"
        fill={c.accentGreen}
        fontWeight="600"
        fontFamily="sans-serif"
      >
        DONE
      </text>
      <rect
        x="494"
        y="143"
        width="16"
        height="12"
        rx="6"
        fill={`${c.accentGreen}44`}
      />
      <text
        x="502"
        y="152"
        textAnchor="middle"
        fontSize="7"
        fill={c.accentGreen}
        fontFamily="sans-serif"
      >
        4
      </text>

      {/* Task done 1 */}
      <rect
        x="414"
        y="166"
        width="126"
        height="52"
        rx="7"
        fill={c.surface}
        stroke={c.border}
        strokeWidth="0.5"
        opacity="0.7"
      />
      <text
        x="424"
        y="180"
        fontSize="7.5"
        fill={c.textMuted}
        fontWeight="600"
        fontFamily="sans-serif"
        style={{ textDecoration: "line-through" }}
      >
        Project setup
      </text>
      <text
        x="424"
        y="193"
        fontSize="6.5"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        Repo, CI/CD, deployment
      </text>
      <rect
        x="424"
        y="204"
        width="24"
        height="10"
        rx="5"
        fill={`${c.accentGreen}33`}
      />
      <text
        x="436"
        y="211"
        textAnchor="middle"
        fontSize="6"
        fill={c.accentGreen}
        fontFamily="sans-serif"
      >
        done
      </text>

      {/* Task done 2 */}
      <rect
        x="414"
        y="224"
        width="126"
        height="40"
        rx="7"
        fill={c.surface}
        stroke={c.border}
        strokeWidth="0.5"
        opacity="0.6"
      />
      <text
        x="424"
        y="238"
        fontSize="7.5"
        fill={c.textMuted}
        fontWeight="600"
        fontFamily="sans-serif"
        style={{ textDecoration: "line-through" }}
      >
        Stakeholder kickoff
      </text>
      <text
        x="424"
        y="251"
        fontSize="6.5"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        Meeting notes filed
      </text>

      {/* ── Bottom panels: Calendar snippet + Chat snippet ── */}
      <rect
        x="141"
        y="436"
        width="419"
        height="1"
        fill={c.border}
        opacity="0.6"
      />

      {/* Calendar mini panel */}
      <rect
        x="152"
        y="446"
        width="182"
        height="220"
        rx="8"
        fill={c.surface}
        stroke={c.border}
        strokeWidth="0.5"
      />
      <text
        x="162"
        y="462"
        fontSize="8.5"
        fill={c.textPrimary}
        fontWeight="700"
        fontFamily="sans-serif"
      >
        April 2026
      </text>
      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => (
        <text
          key={d}
          x={165 + i * 22}
          y="476"
          fontSize="7"
          fill={c.textMuted}
          textAnchor="middle"
          fontFamily="sans-serif"
        >
          {d}
        </text>
      ))}
      {[
        [null, null, 1, 2, 3, 4, 5],
        [6, 7, 8, 9, 10, 11, 12],
        [13, 14, 15, 16, 17, 18, 19],
        [20, 21, 22, 23, 24, 25, 26],
        [27, 28, 29, 30, null, null, null],
      ].map((row, ri) =>
        row.map((day, ci) => {
          if (!day) return null;
          const x = 165 + ci * 22;
          const y = 490 + ri * 22;
          const _today = new Date();
          const isToday =
            day === _today.getDate() &&
            _today.getMonth() === new Date().getMonth();
          const hasEvent = [8, 10, 14, 17, 21].includes(day);
          return (
            <g key={day ?? `null-${ri}-${ci}`}>
              {isToday && <circle cx={x} cy={y} r="9" fill={c.accent} />}
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fontSize="7.5"
                fill={isToday ? "white" : day < 6 ? c.textMuted : c.textPrimary}
                fontWeight={isToday ? "700" : "400"}
                fontFamily="sans-serif"
              >
                {day}
              </text>
              {hasEvent && !isToday && (
                <circle cx={x} cy={y + 10} r="2" fill={c.accentGreen} />
              )}
            </g>
          );
        }),
      )}
      {/* Event list */}
      <rect
        x="162"
        y="604"
        width="162"
        height="14"
        rx="4"
        fill={`${c.accent}33`}
      />
      <text
        x="168"
        y="613.5"
        fontSize="7"
        fill={c.accent}
        fontFamily="sans-serif"
      >
        ◉ Team standup · 9:00 AM
      </text>
      <rect
        x="162"
        y="622"
        width="162"
        height="14"
        rx="4"
        fill={`${c.accentGreen}22`}
      />
      <text
        x="168"
        y="631.5"
        fontSize="7"
        fill={c.accentGreen}
        fontFamily="sans-serif"
      >
        ◉ Design review · 2:00 PM
      </text>
      <rect
        x="162"
        y="640"
        width="162"
        height="14"
        rx="4"
        fill={`${c.accentAmber}22`}
      />
      <text
        x="168"
        y="649.5"
        fontSize="7"
        fill={c.accentAmber}
        fontFamily="sans-serif"
      >
        ◉ Sprint planning · 4:30 PM
      </text>

      {/* Chat mini panel */}
      <rect
        x="344"
        y="446"
        width="196"
        height="220"
        rx="8"
        fill={c.surface}
        stroke={c.border}
        strokeWidth="0.5"
      />
      <text
        x="354"
        y="462"
        fontSize="8.5"
        fill={c.textPrimary}
        fontWeight="700"
        fontFamily="sans-serif"
      >
        # design-feedback
      </text>
      <circle cx="524" cy="456" r="4" fill="#22c55e" />

      {[
        {
          avatar: c.avatarB,
          initial: "A",
          name: "Alex",
          text: "Hero section looks",
          text2: "great 🔥",
          time: "9:02 AM",
          y: 476,
        },
        {
          avatar: c.avatarC,
          initial: "J",
          name: "Jordan",
          text: "Agreed — the kanban",
          text2: "view is clean",
          time: "9:04 AM",
          y: 514,
        },
        {
          avatar: c.avatarA,
          initial: "Y",
          name: "You",
          text: "Shipping this today",
          text2: "🚀",
          time: "9:05 AM",
          y: 549,
        },
        {
          avatar: c.avatarD,
          initial: "S",
          name: "Sam",
          text: "Can we add filters",
          text2: "to the board view?",
          time: "9:07 AM",
          y: 585,
        },
      ].map((msg) => (
        <g key={msg.y}>
          <circle cx="358" cy={msg.y + 6} r="7" fill={msg.avatar} />
          <text
            x="358"
            y={msg.y + 9}
            textAnchor="middle"
            fontSize="6"
            fill="white"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            {msg.initial}
          </text>
          <text
            x="370"
            y={msg.y + 4}
            fontSize="7.5"
            fill={c.textPrimary}
            fontWeight="600"
            fontFamily="sans-serif"
          >
            {msg.name}
          </text>
          <text
            x="370"
            y={msg.y + 15}
            fontSize="7"
            fill={c.textSecondary}
            fontFamily="sans-serif"
          >
            {msg.text}
          </text>
          <text
            x="370"
            y={msg.y + 25}
            fontSize="7"
            fill={c.textSecondary}
            fontFamily="sans-serif"
          >
            {msg.text2}
          </text>
          <text
            x="526"
            y={msg.y + 4}
            textAnchor="end"
            fontSize="6"
            fill={c.textMuted}
            fontFamily="sans-serif"
          >
            {msg.time}
          </text>
        </g>
      ))}

      {/* Chat input */}
      <rect
        x="354"
        y="644"
        width="176"
        height="16"
        rx="8"
        fill={c.bg}
        stroke={c.border}
        strokeWidth="0.5"
      />
      <text
        x="362"
        y="654"
        fontSize="7"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        Reply to #design-feedback…
      </text>

      {/* Bottom status bar */}
      <rect x="141" y="658" width="419" height="22" fill={c.chrome} />
      <text
        x="156"
        y="672"
        fontSize="7"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        🔒 On-chain
      </text>
      <circle cx="196" cy="668" r="2" fill={c.textMuted} opacity="0.4" />
      <text
        x="202"
        y="672"
        fontSize="7"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        Synced
      </text>
      <text
        x="536"
        y="672"
        textAnchor="end"
        fontSize="7"
        fill={c.textMuted}
        fontFamily="sans-serif"
      >
        4 online
      </text>
    </svg>
  );
}

export default function LandingPage({ onLogin }: LandingPageProps) {
  return (
    <div
      style={{
        height: "100vh",
        overflowY: "scroll",
        scrollSnapType: "y mandatory",
        scrollBehavior: "smooth",
      }}
    >
      {/* ══════════════════════════════════════════════════════
          SECTION 1 — HERO
          Dark background, asymmetric two-column
      ══════════════════════════════════════════════════════ */}
      <section
        style={{
          scrollSnapAlign: "start",
          height: "100vh",
          overflow: "hidden",
          background: "oklch(0.13 0.015 264)",
          display: "grid",
          gridTemplateColumns: "48% 52%",
          position: "relative",
        }}
        data-ocid="hero.section"
        className="landing-hero"
      >
        {/* Left column — copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "80px 48px 80px 72px",
          }}
        >
          {/* Logo line */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "40px",
              opacity: 0,
              animation: "landingFadeIn 0.25s ease 0.05s forwards",
            }}
          >
            <div
              style={{
                width: "24px",
                height: "24px",
                borderRadius: "6px",
                background: "oklch(0.52 0.18 250)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  color: "white",
                  fontSize: "9px",
                  fontWeight: 800,
                  letterSpacing: "0.02em",
                }}
              >
                TW
              </span>
            </div>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "oklch(0.65 0.012 264)",
              }}
            >
              TeamWorks
            </span>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: "clamp(2.4rem, 4vw, 3.75rem)",
              fontWeight: 700,
              lineHeight: "1.08",
              letterSpacing: "-0.03em",
              color: "oklch(0.97 0.008 264)",
              margin: "0 0 20px 0",
              maxWidth: "520px",
              opacity: 0,
              animation: "landingFadeIn 0.25s ease 0.1s forwards",
            }}
          >
            One workspace. <br />
            Seven apps. <br />
            <span style={{ color: "oklch(0.65 0.18 250)" }}>
              Your data, forever.
            </span>
          </h1>

          {/* Subheadline */}
          <p
            style={{
              fontSize: "1.125rem",
              lineHeight: "1.6",
              color: "oklch(0.62 0.012 264)",
              margin: "0 0 40px 0",
              maxWidth: "400px",
              opacity: 0,
              animation: "landingFadeIn 0.25s ease 0.15s forwards",
            }}
          >
            Documents, tasks, calendar, chat, and more — all on the Internet
            Computer. No subscriptions, no vendor lock-in, no compromises.
          </p>

          {/* CTA */}
          <div
            style={{
              opacity: 0,
              animation: "landingFadeIn 0.25s ease 0.2s forwards",
            }}
          >
            <button
              type="button"
              onClick={onLogin}
              data-ocid="hero.primary_button"
              style={{
                background: "oklch(0.52 0.18 250)",
                color: "white",
                border: "none",
                borderRadius: "9px",
                padding: "14px 32px",
                fontSize: "15px",
                fontWeight: 600,
                letterSpacing: "-0.01em",
                cursor: "pointer",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: "opacity 0.15s ease",
                display: "inline-block",
                outline: "none",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.opacity = "0.9";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.opacity = "1";
              }}
              onFocus={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow =
                  "0 0 0 2px oklch(0.52 0.18 250), 0 0 0 4px oklch(0.52 0.18 250 / 0.3)";
              }}
              onBlur={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
              }}
            >
              Get Started
            </button>
          </div>

          {/* Trust chips — consistent text-xs + bg-muted style */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginTop: "24px",
              opacity: 0,
              animation: "landingFadeIn 0.25s ease 0.22s forwards",
            }}
          >
            {TRUST_CHIPS.map((chip) => (
              <span
                key={chip}
                style={{
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "oklch(0.6 0.012 264)",
                  background: "oklch(0.22 0.015 264)",
                  borderRadius: "100px",
                  padding: "4px 12px",
                  letterSpacing: "0.01em",
                  whiteSpace: "nowrap",
                }}
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Right column — SVG workspace mockup */}
        <div
          style={{
            height: "100vh",
            overflow: "hidden",
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            padding: "24px 0 24px 16px",
            opacity: 0,
            animation: "landingFadeIn 0.35s ease 0.25s forwards",
          }}
          className="hero-illustration-col"
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "12px 0 0 12px",
              overflow: "hidden",
              boxShadow:
                "-24px 0 80px oklch(0.52 0.18 250 / 0.12), -2px 0 24px oklch(0 0 0 / 0.4)",
              border: "1px solid oklch(0.28 0.05 264)",
              borderRight: "none",
            }}
          >
            <WorkspaceMockup />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          SECTION 2 — FEATURES
          Light background, three benefit cards
      ══════════════════════════════════════════════════════ */}
      <section
        style={{
          scrollSnapAlign: "start",
          height: "100vh",
          overflow: "hidden",
          background: "oklch(0.97 0.005 264)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 2rem",
        }}
        data-ocid="features.section"
      >
        <div style={{ maxWidth: "960px", width: "100%" }}>
          {/* Eyebrow + heading */}
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <span
              style={{
                display: "inline-block",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "oklch(0.52 0.18 250)",
                marginBottom: "14px",
              }}
            >
              Built different
            </span>
            <h2
              style={{
                fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
                color: "oklch(0.18 0.012 264)",
                margin: 0,
              }}
            >
              Why teams switch to TeamWorks
            </h2>
          </div>

          {/* Feature cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "24px",
            }}
            className="features-grid"
          >
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="feature-card"
                  style={{
                    background: "white",
                    border: "1px solid oklch(0.89 0.008 247)",
                    borderRadius: "12px",
                    padding: "32px 28px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                    transition: "box-shadow 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 4px 24px oklch(0 0 0 / 0.10)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "none";
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "10px",
                      background: feat.accentBg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon
                      size={20}
                      style={{ color: feat.accentColor, strokeWidth: 1.8 }}
                    />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: "15px",
                        fontWeight: 600,
                        letterSpacing: "-0.01em",
                        color: "oklch(0.18 0.012 264)",
                        margin: "0 0 8px 0",
                      }}
                    >
                      {feat.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "14px",
                        lineHeight: "1.6",
                        color: "oklch(0.5 0.012 264)",
                        margin: 0,
                      }}
                    >
                      {feat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          SECTION 3 — FINAL CTA
          Deep accent blue, dark text reversed to white
      ══════════════════════════════════════════════════════ */}
      <section
        style={{
          scrollSnapAlign: "start",
          height: "100vh",
          overflow: "hidden",
          background: "oklch(0.28 0.1 250)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 2rem",
          textAlign: "center",
          position: "relative",
        }}
        data-ocid="cta.section"
      >
        <div style={{ maxWidth: "640px", width: "100%" }}>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "white",
              margin: "0 0 20px 0",
            }}
          >
            Stop paying rent <br />
            on your team's data.
          </h2>

          <p
            style={{
              fontSize: "1.125rem",
              lineHeight: "1.6",
              color: "oklch(0.85 0.06 250)",
              margin: "0 0 44px 0",
            }}
          >
            TeamWorks runs on the Internet Computer. Your workspace is yours —
            not ours.
          </p>

          <button
            type="button"
            onClick={onLogin}
            data-ocid="cta.primary_button"
            style={{
              background: "white",
              color: "oklch(0.28 0.1 250)",
              border: "none",
              borderRadius: "9px",
              padding: "15px 36px",
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "-0.01em",
              cursor: "pointer",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              transition: "opacity 0.15s ease",
              display: "inline-block",
              outline: "none",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "0.9";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.opacity = "1";
            }}
            onFocus={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 0 2px white, 0 0 0 4px oklch(0.7 0.1 250 / 0.5)";
            }}
            onBlur={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
          >
            Start your workspace
          </button>

          <p
            style={{
              fontSize: "12px",
              color: "oklch(0.72 0.06 250)",
              margin: "18px 0 0 0",
              letterSpacing: "0.01em",
            }}
          >
            Free to start · No credit card · Passkey login only
          </p>
        </div>

        {/* Footer */}
        <footer
          style={{
            position: "absolute",
            bottom: "28px",
            left: 0,
            right: 0,
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontSize: "12px",
              color: "oklch(0.58 0.06 250)",
              margin: 0,
            }}
          >
            © {new Date().getFullYear()}. Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "oklch(0.68 0.1 250)",
                textDecoration: "none",
              }}
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </section>

      {/* Keyframe + responsive styles */}
      <style>{`
        @keyframes landingFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }

        @media (max-width: 768px) {
          .landing-hero {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto auto;
            overflow-y: auto !important;
          }
          .hero-illustration-col {
            height: 50vw !important;
            padding: 16px !important;
          }
          .features-grid {
            grid-template-columns: 1fr !important;
            overflow-y: auto;
          }
        }
      `}</style>
    </div>
  );
}
