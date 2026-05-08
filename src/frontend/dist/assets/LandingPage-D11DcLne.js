import { c as createLucideIcon, j as jsxRuntimeExports, A as APP_COLORS, S as STATIC_BG_DARK } from "./index-DOQ1pHde.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const FEATURES = [
  {
    icon: Shield,
    title: "Your data, never theirs",
    description: "Everything lives on the Internet Computer blockchain. No company can access, sell, or delete your team's work.",
    // oklch tokens — no hardcoded hex
    accentColor: "oklch(0.52 0.18 250)",
    accentBg: "oklch(0.52 0.18 250 / 0.09)"
  },
  {
    icon: Layers,
    title: "Seven apps, zero switching",
    description: "Documents, Sheets, Presentations, Tasks, Calendar, Chat, and Notes — all in one workspace, sharing one context.",
    accentColor: "oklch(0.55 0.19 160)",
    accentBg: "oklch(0.55 0.19 160 / 0.09)"
  },
  {
    icon: Zap,
    title: "Ready in 60 seconds",
    description: "Passkey login via Internet Identity, auto-seeded workspace, and your whole team inside in under a minute.",
    accentColor: "oklch(0.62 0.22 35)",
    accentBg: "oklch(0.62 0.22 35 / 0.09)"
  }
];
const TRUST_CHIPS = [
  "No passwords · passkey login",
  "On-chain · you own your data",
  "7 apps · one workspace"
];
function WorkspaceMockup() {
  const c = {
    bg: STATIC_BG_DARK,
    sidebar: "oklch(0.12 0.018 264)",
    sidebarBorder: "oklch(0.22 0.018 264)",
    accent: APP_COLORS.documents,
    accentGreen: APP_COLORS.sheets,
    accentAmber: APP_COLORS.presentations,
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
    avatarD: APP_COLORS.chat
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 560 680",
      xmlns: "http://www.w3.org/2000/svg",
      style: { width: "100%", height: "100%", display: "block" },
      "aria-label": "TeamWorks workspace — tasks, documents, calendar and chat",
      role: "img",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "560", height: "680", rx: "12", fill: c.chrome }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "560", height: "38", rx: "0", fill: c.chromeBorder }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { width: "560", height: "38", rx: "12", fill: c.chromeBorder }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { y: "26", width: "560", height: "12", fill: c.chromeBorder }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "20", cy: "19", r: "5", fill: "#ff5f57" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "36", cy: "19", r: "5", fill: "#febc2e" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "52", cy: "19", r: "5", fill: "#28c840" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "100", y: "10", width: "360", height: "18", rx: "9", fill: "#1c1f30" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "280",
            y: "22.5",
            textAnchor: "middle",
            fontSize: "8",
            fill: c.textMuted,
            fontFamily: "monospace",
            children: "teamworks.icp"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "500", cy: "19", r: "8", fill: c.avatarD }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "514", cy: "19", r: "8", fill: c.avatarC }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "528", cy: "19", r: "8", fill: c.avatarB }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "542", cy: "19", r: "8", fill: c.avatarA }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "500",
            y: "22",
            textAnchor: "middle",
            fontSize: "6",
            fill: "white",
            fontWeight: "700",
            children: "S"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "514",
            y: "22",
            textAnchor: "middle",
            fontSize: "6",
            fill: "white",
            fontWeight: "700",
            children: "J"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "528",
            y: "22",
            textAnchor: "middle",
            fontSize: "6",
            fill: "white",
            fontWeight: "700",
            children: "A"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "542",
            y: "22",
            textAnchor: "middle",
            fontSize: "6",
            fill: "white",
            fontWeight: "700",
            children: "Y"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "505", cy: "25", r: "2.5", fill: "#22c55e" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "519", cy: "25", r: "2.5", fill: "#22c55e" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "533", cy: "25", r: "2.5", fill: "#22c55e" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "0", y: "38", width: "560", height: "26", fill: "#171928" }),
        [
          { label: "Tasks", x: 10, active: true },
          { label: "Docs", x: 72, active: false },
          { label: "Calendar", x: 122, active: false },
          { label: "Chat", x: 188, active: false },
          { label: "Sheets", x: 228, active: false }
        ].map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "rect",
            {
              x: tab.x,
              y: "40",
              width: tab.label.length * 6.2 + 12,
              height: "22",
              rx: "5",
              fill: tab.active ? `${c.accent}33` : "transparent"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: tab.x + (tab.label.length * 6.2 + 12) / 2,
              y: "54",
              textAnchor: "middle",
              fontSize: "8",
              fill: tab.active ? c.accent : c.textMuted,
              fontWeight: tab.active ? "700" : "400",
              fontFamily: "sans-serif",
              children: tab.label
            }
          ),
          tab.active && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "rect",
            {
              x: tab.x,
              y: "60",
              width: tab.label.length * 6.2 + 12,
              height: "2",
              rx: "1",
              fill: c.accent
            }
          )
        ] }, tab.label)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "0", y: "64", width: "140", height: "616", fill: c.sidebar }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "139", y: "64", width: "1", height: "616", fill: c.sidebarBorder }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "12", y: "76", width: "22", height: "22", rx: "6", fill: c.accent }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "23",
            y: "91",
            textAnchor: "middle",
            fontSize: "7",
            fill: "white",
            fontWeight: "800",
            children: "TW"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "42",
            y: "91",
            fontSize: "9",
            fill: c.textPrimary,
            fontWeight: "600",
            fontFamily: "sans-serif",
            children: "TeamWorks"
          }
        ),
        [
          { label: "Home", icon: "⌂", y: 114, active: false, color: c.textMuted },
          {
            label: "Projects",
            icon: "◈",
            y: 132,
            active: false,
            color: c.textSecondary
          },
          { label: "Tasks", icon: "✓", y: 152, active: true, color: c.accent },
          {
            label: "Documents",
            icon: "▤",
            y: 170,
            active: false,
            color: c.textMuted
          },
          {
            label: "Sheets",
            icon: "⊞",
            y: 188,
            active: false,
            color: c.textMuted
          },
          {
            label: "Presentations",
            icon: "▷",
            y: 206,
            active: false,
            color: c.textMuted
          },
          {
            label: "Calendar",
            icon: "▦",
            y: 224,
            active: false,
            color: c.textMuted
          },
          { label: "Chat", icon: "◉", y: 242, active: false, color: c.textMuted },
          {
            label: "Notes",
            icon: "≡",
            y: 260,
            active: false,
            color: c.textMuted
          }
        ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
          item.active && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "rect",
            {
              x: "0",
              y: item.y - 6,
              width: "3",
              height: "18",
              rx: "1.5",
              fill: c.accent
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "rect",
            {
              x: "8",
              y: item.y - 6,
              width: "124",
              height: "18",
              rx: "5",
              fill: item.active ? `${c.accent}22` : "transparent"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "20",
              y: item.y + 5,
              fontSize: "8",
              fill: item.active ? c.accent : item.color,
              fontFamily: "sans-serif",
              children: item.icon
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "32",
              y: item.y + 6,
              fontSize: "8",
              fill: item.active ? c.accent : item.color,
              fontWeight: item.active ? "700" : "400",
              fontFamily: "sans-serif",
              children: item.label
            }
          )
        ] }, item.label)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "8", y: "288", width: "124", height: "1", fill: c.sidebarBorder }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "14",
            y: "304",
            fontSize: "7",
            fill: c.textMuted,
            fontWeight: "600",
            fontFamily: "sans-serif",
            letterSpacing: "1",
            children: "PROJECTS"
          }
        ),
        [
          { label: "Website Redesign", color: c.accent, y: 318 },
          { label: "Product Launch", color: c.accentGreen, y: 334 },
          { label: "Design System", color: c.accentAmber, y: 350 }
        ].map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "18", cy: p.y - 1, r: "3.5", fill: p.color, opacity: "0.9" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "27",
              y: p.y + 4,
              fontSize: "7.5",
              fill: c.textSecondary,
              fontFamily: "sans-serif",
              children: p.label
            }
          )
        ] }, p.label)),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "8", y: "618", width: "124", height: "18", rx: "5", fill: "transparent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "20",
            y: "630",
            fontSize: "8",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "👤"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "32",
            y: "631",
            fontSize: "8",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "People"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "141", y: "64", width: "419", height: "616", fill: c.bg }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "141", y: "64", width: "419", height: "44", fill: c.surface }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "141", y: "107", width: "419", height: "1", fill: c.border }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "156",
            y: "90",
            fontSize: "8",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "Projects"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "187",
            y: "90",
            fontSize: "8",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "›"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "194",
            y: "90",
            fontSize: "8",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "Website Redesign"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "263",
            y: "90",
            fontSize: "8",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "›"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "269",
            y: "90",
            fontSize: "8",
            fill: c.textPrimary,
            fontWeight: "600",
            fontFamily: "sans-serif",
            children: "Tasks"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "490", y: "74", width: "58", height: "22", rx: "6", fill: c.accent }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "519",
            y: "88",
            textAnchor: "middle",
            fontSize: "8",
            fill: "white",
            fontWeight: "700",
            fontFamily: "sans-serif",
            children: "+ New"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "156",
            y: "114",
            width: "38",
            height: "16",
            rx: "8",
            fill: c.surface,
            stroke: c.border,
            strokeWidth: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "175",
            y: "124",
            textAnchor: "middle",
            fontSize: "7",
            fill: c.textSecondary,
            fontFamily: "sans-serif",
            children: "All"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "200",
            y: "114",
            width: "52",
            height: "16",
            rx: "8",
            fill: c.surface,
            stroke: c.border,
            strokeWidth: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "226",
            y: "124",
            textAnchor: "middle",
            fontSize: "7",
            fill: c.textSecondary,
            fontFamily: "sans-serif",
            children: "My Tasks"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "258",
            y: "114",
            width: "46",
            height: "16",
            rx: "8",
            fill: `${c.accent}33`,
            stroke: `${c.accent}66`,
            strokeWidth: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "281",
            y: "124",
            textAnchor: "middle",
            fontSize: "7",
            fill: c.accent,
            fontFamily: "sans-serif",
            children: "High Pri"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "152",
            y: "138",
            width: "116",
            height: "22",
            rx: "6",
            fill: c.surfaceHover
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "162",
            y: "152",
            fontSize: "8.5",
            fill: c.textSecondary,
            fontWeight: "600",
            fontFamily: "sans-serif",
            children: "TODO"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "232",
            y: "143",
            width: "16",
            height: "12",
            rx: "6",
            fill: `${c.textMuted}55`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "240",
            y: "152",
            textAnchor: "middle",
            fontSize: "7",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "3"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "152",
            y: "166",
            width: "116",
            height: "70",
            rx: "7",
            fill: c.surface,
            stroke: c.border,
            strokeWidth: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "162",
            y: "180",
            fontSize: "7.5",
            fill: c.textPrimary,
            fontWeight: "600",
            fontFamily: "sans-serif",
            children: "Homepage redesign"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "162", y: "186", width: "56", height: "1", fill: c.border }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "162",
            y: "197",
            fontSize: "6.5",
            fill: c.textSecondary,
            fontFamily: "sans-serif",
            children: "Update hero section and nav"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "162", y: "206", width: "38", height: "12", rx: "6", fill: c.tag1 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "181",
            y: "214.5",
            textAnchor: "middle",
            fontSize: "6",
            fill: "#7aa3f7",
            fontFamily: "sans-serif",
            children: "design"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "246", cy: "212", r: "6", fill: c.avatarA }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "246",
            y: "215",
            textAnchor: "middle",
            fontSize: "5.5",
            fill: "white",
            fontWeight: "700",
            children: "Y"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "162",
            y: "228",
            fontSize: "6",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "Apr 10"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "152",
            y: "242",
            width: "116",
            height: "58",
            rx: "7",
            fill: c.surface,
            stroke: c.border,
            strokeWidth: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "162",
            y: "256",
            fontSize: "7.5",
            fill: c.textPrimary,
            fontWeight: "600",
            fontFamily: "sans-serif",
            children: "Write API docs"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "162",
            y: "268",
            fontSize: "6.5",
            fill: c.textSecondary,
            fontFamily: "sans-serif",
            children: "Cover auth endpoints"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "162", y: "277", width: "32", height: "12", rx: "6", fill: c.tag3 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "178",
            y: "285.5",
            textAnchor: "middle",
            fontSize: "6",
            fill: "#c084fc",
            fontFamily: "sans-serif",
            children: "docs"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "246", cy: "283", r: "6", fill: c.avatarB }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "246",
            y: "286",
            textAnchor: "middle",
            fontSize: "5.5",
            fill: "white",
            fontWeight: "700",
            children: "A"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "152",
            y: "306",
            width: "116",
            height: "44",
            rx: "7",
            fill: c.surface,
            stroke: c.border,
            strokeWidth: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "162",
            y: "320",
            fontSize: "7.5",
            fill: c.textPrimary,
            fontWeight: "600",
            fontFamily: "sans-serif",
            children: "Mobile breakpoints"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "162",
            y: "333",
            fontSize: "6.5",
            fill: c.textSecondary,
            fontFamily: "sans-serif",
            children: "Responsive polish pass"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "278",
            y: "138",
            width: "126",
            height: "22",
            rx: "6",
            fill: c.surfaceHover
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "288",
            y: "152",
            fontSize: "8.5",
            fill: c.accentAmber,
            fontWeight: "600",
            fontFamily: "sans-serif",
            children: "IN PROGRESS"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "362",
            y: "143",
            width: "16",
            height: "12",
            rx: "6",
            fill: `${c.accentAmber}44`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "370",
            y: "152",
            textAnchor: "middle",
            fontSize: "7",
            fill: c.accentAmber,
            fontFamily: "sans-serif",
            children: "2"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "278",
            y: "166",
            width: "126",
            height: "82",
            rx: "7",
            fill: c.surface,
            stroke: `${c.accentAmber}55`,
            strokeWidth: "1"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "278", y: "166", width: "4", height: "82", rx: "2", fill: c.accentAmber }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "290",
            y: "180",
            fontSize: "7.5",
            fill: c.textPrimary,
            fontWeight: "600",
            fontFamily: "sans-serif",
            children: "Auth flow implementation"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "290",
            y: "192",
            fontSize: "6.5",
            fill: c.textSecondary,
            fontFamily: "sans-serif",
            children: "Internet Identity wiring"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "290",
            y: "208",
            fontSize: "6",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "Subtasks: 3/5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "290", y: "212", width: "96", height: "4", rx: "2", fill: c.border }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "290",
            y: "212",
            width: "57.6",
            height: "4",
            rx: "2",
            fill: c.accentAmber
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "290", y: "224", width: "42", height: "12", rx: "6", fill: c.tag2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "311",
            y: "232.5",
            textAnchor: "middle",
            fontSize: "6",
            fill: "#6ee7b7",
            fontFamily: "sans-serif",
            children: "backend"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "388", cy: "230", r: "6", fill: c.avatarC }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "388",
            y: "233",
            textAnchor: "middle",
            fontSize: "5.5",
            fill: "white",
            fontWeight: "700",
            children: "J"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "290",
            y: "242",
            fontSize: "6",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "Apr 8 · High"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "278",
            y: "254",
            width: "126",
            height: "58",
            rx: "7",
            fill: c.surface,
            stroke: c.border,
            strokeWidth: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "278", y: "254", width: "4", height: "58", rx: "2", fill: c.accentAmber }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "290",
            y: "268",
            fontSize: "7.5",
            fill: c.textPrimary,
            fontWeight: "600",
            fontFamily: "sans-serif",
            children: "UI component library"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "290",
            y: "280",
            fontSize: "6.5",
            fill: c.textSecondary,
            fontFamily: "sans-serif",
            children: "Button + input variants"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "388", cy: "291", r: "6", fill: c.avatarA }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "388",
            y: "294",
            textAnchor: "middle",
            fontSize: "5.5",
            fill: "white",
            fontWeight: "700",
            children: "Y"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "414",
            y: "138",
            width: "126",
            height: "22",
            rx: "6",
            fill: c.surfaceHover
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "424",
            y: "152",
            fontSize: "8.5",
            fill: c.accentGreen,
            fontWeight: "600",
            fontFamily: "sans-serif",
            children: "DONE"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "494",
            y: "143",
            width: "16",
            height: "12",
            rx: "6",
            fill: `${c.accentGreen}44`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "502",
            y: "152",
            textAnchor: "middle",
            fontSize: "7",
            fill: c.accentGreen,
            fontFamily: "sans-serif",
            children: "4"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "414",
            y: "166",
            width: "126",
            height: "52",
            rx: "7",
            fill: c.surface,
            stroke: c.border,
            strokeWidth: "0.5",
            opacity: "0.7"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "424",
            y: "180",
            fontSize: "7.5",
            fill: c.textMuted,
            fontWeight: "600",
            fontFamily: "sans-serif",
            style: { textDecoration: "line-through" },
            children: "Project setup"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "424",
            y: "193",
            fontSize: "6.5",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "Repo, CI/CD, deployment"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "424",
            y: "204",
            width: "24",
            height: "10",
            rx: "5",
            fill: `${c.accentGreen}33`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "436",
            y: "211",
            textAnchor: "middle",
            fontSize: "6",
            fill: c.accentGreen,
            fontFamily: "sans-serif",
            children: "done"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "414",
            y: "224",
            width: "126",
            height: "40",
            rx: "7",
            fill: c.surface,
            stroke: c.border,
            strokeWidth: "0.5",
            opacity: "0.6"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "424",
            y: "238",
            fontSize: "7.5",
            fill: c.textMuted,
            fontWeight: "600",
            fontFamily: "sans-serif",
            style: { textDecoration: "line-through" },
            children: "Stakeholder kickoff"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "424",
            y: "251",
            fontSize: "6.5",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "Meeting notes filed"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "141",
            y: "436",
            width: "419",
            height: "1",
            fill: c.border,
            opacity: "0.6"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "152",
            y: "446",
            width: "182",
            height: "220",
            rx: "8",
            fill: c.surface,
            stroke: c.border,
            strokeWidth: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "162",
            y: "462",
            fontSize: "8.5",
            fill: c.textPrimary,
            fontWeight: "700",
            fontFamily: "sans-serif",
            children: "April 2026"
          }
        ),
        ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: 165 + i * 22,
            y: "476",
            fontSize: "7",
            fill: c.textMuted,
            textAnchor: "middle",
            fontFamily: "sans-serif",
            children: d
          },
          d
        )),
        [
          [null, null, 1, 2, 3, 4, 5],
          [6, 7, 8, 9, 10, 11, 12],
          [13, 14, 15, 16, 17, 18, 19],
          [20, 21, 22, 23, 24, 25, 26],
          [27, 28, 29, 30, null, null, null]
        ].map(
          (row, ri) => row.map((day, ci) => {
            if (!day) return null;
            const x = 165 + ci * 22;
            const y = 490 + ri * 22;
            const _today = /* @__PURE__ */ new Date();
            const isToday = day === _today.getDate() && _today.getMonth() === (/* @__PURE__ */ new Date()).getMonth();
            const hasEvent = [8, 10, 14, 17, 21].includes(day);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
              isToday && /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: x, cy: y, r: "9", fill: c.accent }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "text",
                {
                  x,
                  y: y + 4,
                  textAnchor: "middle",
                  fontSize: "7.5",
                  fill: isToday ? "white" : day < 6 ? c.textMuted : c.textPrimary,
                  fontWeight: isToday ? "700" : "400",
                  fontFamily: "sans-serif",
                  children: day
                }
              ),
              hasEvent && !isToday && /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: x, cy: y + 10, r: "2", fill: c.accentGreen })
            ] }, day ?? `null-${ri}-${ci}`);
          })
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "162",
            y: "604",
            width: "162",
            height: "14",
            rx: "4",
            fill: `${c.accent}33`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "168",
            y: "613.5",
            fontSize: "7",
            fill: c.accent,
            fontFamily: "sans-serif",
            children: "◉ Team standup · 9:00 AM"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "162",
            y: "622",
            width: "162",
            height: "14",
            rx: "4",
            fill: `${c.accentGreen}22`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "168",
            y: "631.5",
            fontSize: "7",
            fill: c.accentGreen,
            fontFamily: "sans-serif",
            children: "◉ Design review · 2:00 PM"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "162",
            y: "640",
            width: "162",
            height: "14",
            rx: "4",
            fill: `${c.accentAmber}22`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "168",
            y: "649.5",
            fontSize: "7",
            fill: c.accentAmber,
            fontFamily: "sans-serif",
            children: "◉ Sprint planning · 4:30 PM"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "344",
            y: "446",
            width: "196",
            height: "220",
            rx: "8",
            fill: c.surface,
            stroke: c.border,
            strokeWidth: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "354",
            y: "462",
            fontSize: "8.5",
            fill: c.textPrimary,
            fontWeight: "700",
            fontFamily: "sans-serif",
            children: "# design-feedback"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "524", cy: "456", r: "4", fill: "#22c55e" }),
        [
          {
            avatar: c.avatarB,
            initial: "A",
            name: "Alex",
            text: "Hero section looks",
            text2: "great 🔥",
            time: "9:02 AM",
            y: 476
          },
          {
            avatar: c.avatarC,
            initial: "J",
            name: "Jordan",
            text: "Agreed — the kanban",
            text2: "view is clean",
            time: "9:04 AM",
            y: 514
          },
          {
            avatar: c.avatarA,
            initial: "Y",
            name: "You",
            text: "Shipping this today",
            text2: "🚀",
            time: "9:05 AM",
            y: 549
          },
          {
            avatar: c.avatarD,
            initial: "S",
            name: "Sam",
            text: "Can we add filters",
            text2: "to the board view?",
            time: "9:07 AM",
            y: 585
          }
        ].map((msg) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "358", cy: msg.y + 6, r: "7", fill: msg.avatar }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "358",
              y: msg.y + 9,
              textAnchor: "middle",
              fontSize: "6",
              fill: "white",
              fontWeight: "700",
              fontFamily: "sans-serif",
              children: msg.initial
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "370",
              y: msg.y + 4,
              fontSize: "7.5",
              fill: c.textPrimary,
              fontWeight: "600",
              fontFamily: "sans-serif",
              children: msg.name
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "370",
              y: msg.y + 15,
              fontSize: "7",
              fill: c.textSecondary,
              fontFamily: "sans-serif",
              children: msg.text
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "370",
              y: msg.y + 25,
              fontSize: "7",
              fill: c.textSecondary,
              fontFamily: "sans-serif",
              children: msg.text2
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "text",
            {
              x: "526",
              y: msg.y + 4,
              textAnchor: "end",
              fontSize: "6",
              fill: c.textMuted,
              fontFamily: "sans-serif",
              children: msg.time
            }
          )
        ] }, msg.y)),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "rect",
          {
            x: "354",
            y: "644",
            width: "176",
            height: "16",
            rx: "8",
            fill: c.bg,
            stroke: c.border,
            strokeWidth: "0.5"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "362",
            y: "654",
            fontSize: "7",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "Reply to #design-feedback…"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "141", y: "658", width: "419", height: "22", fill: c.chrome }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "156",
            y: "672",
            fontSize: "7",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "🔒 On-chain"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "196", cy: "668", r: "2", fill: c.textMuted, opacity: "0.4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "202",
            y: "672",
            fontSize: "7",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "Synced"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "text",
          {
            x: "536",
            y: "672",
            textAnchor: "end",
            fontSize: "7",
            fill: c.textMuted,
            fontFamily: "sans-serif",
            children: "4 online"
          }
        )
      ]
    }
  );
}
function LandingPage({ onLogin }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      style: {
        height: "100vh",
        overflowY: "scroll",
        scrollSnapType: "y mandatory",
        scrollBehavior: "smooth"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            style: {
              scrollSnapAlign: "start",
              height: "100vh",
              overflow: "hidden",
              background: "oklch(0.13 0.015 264)",
              display: "grid",
              gridTemplateColumns: "48% 52%",
              position: "relative"
            },
            "data-ocid": "hero.section",
            className: "landing-hero",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "80px 48px 80px 72px"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          marginBottom: "40px",
                          opacity: 0,
                          animation: "landingFadeIn 0.25s ease 0.05s forwards"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                width: "24px",
                                height: "24px",
                                borderRadius: "6px",
                                background: "oklch(0.52 0.18 250)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "span",
                                {
                                  style: {
                                    color: "white",
                                    fontSize: "9px",
                                    fontWeight: 800,
                                    letterSpacing: "0.02em"
                                  },
                                  children: "TW"
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              style: {
                                fontSize: "11px",
                                fontWeight: 600,
                                letterSpacing: "0.12em",
                                textTransform: "uppercase",
                                color: "oklch(0.65 0.012 264)"
                              },
                              children: "TeamWorks"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "h1",
                      {
                        style: {
                          fontSize: "clamp(2.4rem, 4vw, 3.75rem)",
                          fontWeight: 700,
                          lineHeight: "1.08",
                          letterSpacing: "-0.03em",
                          color: "oklch(0.97 0.008 264)",
                          margin: "0 0 20px 0",
                          maxWidth: "520px",
                          opacity: 0,
                          animation: "landingFadeIn 0.25s ease 0.1s forwards"
                        },
                        children: [
                          "One workspace. ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                          "Seven apps. ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "oklch(0.65 0.18 250)" }, children: "Your data, forever." })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        style: {
                          fontSize: "1.125rem",
                          lineHeight: "1.6",
                          color: "oklch(0.62 0.012 264)",
                          margin: "0 0 40px 0",
                          maxWidth: "400px",
                          opacity: 0,
                          animation: "landingFadeIn 0.25s ease 0.15s forwards"
                        },
                        children: "Documents, tasks, calendar, chat, and more — all on the Internet Computer. No subscriptions, no vendor lock-in, no compromises."
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          opacity: 0,
                          animation: "landingFadeIn 0.25s ease 0.2s forwards"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: onLogin,
                            "data-ocid": "hero.primary_button",
                            style: {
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
                              outline: "none"
                            },
                            onMouseEnter: (e) => {
                              e.currentTarget.style.opacity = "0.9";
                            },
                            onMouseLeave: (e) => {
                              e.currentTarget.style.opacity = "1";
                            },
                            onFocus: (e) => {
                              e.currentTarget.style.boxShadow = "0 0 0 2px oklch(0.52 0.18 250), 0 0 0 4px oklch(0.52 0.18 250 / 0.3)";
                            },
                            onBlur: (e) => {
                              e.currentTarget.style.boxShadow = "none";
                            },
                            children: "Get Started"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "8px",
                          marginTop: "24px",
                          opacity: 0,
                          animation: "landingFadeIn 0.25s ease 0.22s forwards"
                        },
                        children: TRUST_CHIPS.map((chip) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            style: {
                              fontSize: "12px",
                              fontWeight: 500,
                              color: "oklch(0.6 0.012 264)",
                              background: "oklch(0.22 0.015 264)",
                              borderRadius: "100px",
                              padding: "4px 12px",
                              letterSpacing: "0.01em",
                              whiteSpace: "nowrap"
                            },
                            children: chip
                          },
                          chip
                        ))
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    height: "100vh",
                    overflow: "hidden",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-start",
                    padding: "24px 0 24px 16px",
                    opacity: 0,
                    animation: "landingFadeIn 0.35s ease 0.25s forwards"
                  },
                  className: "hero-illustration-col",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      style: {
                        width: "100%",
                        height: "100%",
                        borderRadius: "12px 0 0 12px",
                        overflow: "hidden",
                        boxShadow: "-24px 0 80px oklch(0.52 0.18 250 / 0.12), -2px 0 24px oklch(0 0 0 / 0.4)",
                        border: "1px solid oklch(0.28 0.05 264)",
                        borderRight: "none"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(WorkspaceMockup, {})
                    }
                  )
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            style: {
              scrollSnapAlign: "start",
              height: "100vh",
              overflow: "hidden",
              background: "oklch(0.97 0.005 264)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 2rem"
            },
            "data-ocid": "features.section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { maxWidth: "960px", width: "100%" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { textAlign: "center", marginBottom: "56px" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    style: {
                      display: "inline-block",
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "oklch(0.52 0.18 250)",
                      marginBottom: "14px"
                    },
                    children: "Built different"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    style: {
                      fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                      fontWeight: 700,
                      letterSpacing: "-0.025em",
                      lineHeight: 1.15,
                      color: "oklch(0.18 0.012 264)",
                      margin: 0
                    },
                    children: "Why teams switch to TeamWorks"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "24px"
                  },
                  className: "features-grid",
                  children: FEATURES.map((feat) => {
                    const Icon = feat.icon;
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "feature-card",
                        style: {
                          background: "white",
                          border: "1px solid oklch(0.89 0.008 247)",
                          borderRadius: "12px",
                          padding: "32px 28px",
                          display: "flex",
                          flexDirection: "column",
                          gap: "16px",
                          transition: "box-shadow 0.2s ease"
                        },
                        onMouseEnter: (e) => {
                          e.currentTarget.style.boxShadow = "0 4px 24px oklch(0 0 0 / 0.10)";
                        },
                        onMouseLeave: (e) => {
                          e.currentTarget.style.boxShadow = "none";
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              style: {
                                width: "40px",
                                height: "40px",
                                borderRadius: "10px",
                                background: feat.accentBg,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Icon,
                                {
                                  size: 20,
                                  style: { color: feat.accentColor, strokeWidth: 1.8 }
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "h3",
                              {
                                style: {
                                  fontSize: "15px",
                                  fontWeight: 600,
                                  letterSpacing: "-0.01em",
                                  color: "oklch(0.18 0.012 264)",
                                  margin: "0 0 8px 0"
                                },
                                children: feat.title
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "p",
                              {
                                style: {
                                  fontSize: "14px",
                                  lineHeight: "1.6",
                                  color: "oklch(0.5 0.012 264)",
                                  margin: 0
                                },
                                children: feat.description
                              }
                            )
                          ] })
                        ]
                      },
                      feat.title
                    );
                  })
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            style: {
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
              position: "relative"
            },
            "data-ocid": "cta.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { maxWidth: "640px", width: "100%" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h2",
                  {
                    style: {
                      fontSize: "clamp(2rem, 4vw, 3rem)",
                      fontWeight: 700,
                      letterSpacing: "-0.03em",
                      lineHeight: 1.1,
                      color: "white",
                      margin: "0 0 20px 0"
                    },
                    children: [
                      "Stop paying rent ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      "on your team's data."
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    style: {
                      fontSize: "1.125rem",
                      lineHeight: "1.6",
                      color: "oklch(0.85 0.06 250)",
                      margin: "0 0 44px 0"
                    },
                    children: "TeamWorks runs on the Internet Computer. Your workspace is yours — not ours."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: onLogin,
                    "data-ocid": "cta.primary_button",
                    style: {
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
                      outline: "none"
                    },
                    onMouseEnter: (e) => {
                      e.currentTarget.style.opacity = "0.9";
                    },
                    onMouseLeave: (e) => {
                      e.currentTarget.style.opacity = "1";
                    },
                    onFocus: (e) => {
                      e.currentTarget.style.boxShadow = "0 0 0 2px white, 0 0 0 4px oklch(0.7 0.1 250 / 0.5)";
                    },
                    onBlur: (e) => {
                      e.currentTarget.style.boxShadow = "none";
                    },
                    children: "Start your workspace"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    style: {
                      fontSize: "12px",
                      color: "oklch(0.72 0.06 250)",
                      margin: "18px 0 0 0",
                      letterSpacing: "0.01em"
                    },
                    children: "Free to start · No credit card · Passkey login only"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "footer",
                {
                  style: {
                    position: "absolute",
                    bottom: "28px",
                    left: 0,
                    right: 0,
                    textAlign: "center"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      style: {
                        fontSize: "12px",
                        color: "oklch(0.58 0.06 250)",
                        margin: 0
                      },
                      children: [
                        "© ",
                        (/* @__PURE__ */ new Date()).getFullYear(),
                        ". Built with ♥ using",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "a",
                          {
                            href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            style: {
                              color: "oklch(0.68 0.1 250)",
                              textDecoration: "none"
                            },
                            children: "caffeine.ai"
                          }
                        )
                      ]
                    }
                  )
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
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
      ` })
      ]
    }
  );
}
export {
  LandingPage as default
};
