import { j as jsxRuntimeExports, b as cn, a8 as ROLE_BADGE_COLORS, a9 as PRIORITY_COLORS } from "./index-DOQ1pHde.js";
const PRIORITY_STYLES = {
  "priority-high": {
    bg: PRIORITY_COLORS.high.bg,
    color: PRIORITY_COLORS.high.text
  },
  "priority-medium": {
    bg: PRIORITY_COLORS.medium.bg,
    color: PRIORITY_COLORS.medium.text
  },
  "priority-low": {
    bg: PRIORITY_COLORS.low.bg,
    color: PRIORITY_COLORS.low.text
  },
  label: { bg: "oklch(0.94 0.015 264)", color: "oklch(0.45 0.02 264)" },
  tag: { bg: "oklch(0.94 0.015 264)", color: "oklch(0.45 0.02 264)" }
};
function getVariantStyles(variant) {
  if (variant.startsWith("role-")) {
    const roleKey = variant.replace("role-", "");
    const roleColor = ROLE_BADGE_COLORS[roleKey];
    if (roleColor) {
      return { bg: roleColor.bg, color: roleColor.text };
    }
  }
  return PRIORITY_STYLES[variant] ?? PRIORITY_STYLES.label;
}
function BadgeChip({
  variant = "label",
  children,
  className,
  customColor
}) {
  const styles = customColor ?? getVariantStyles(variant);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center h-5 px-2 rounded-full text-[11px] font-semibold leading-none flex-shrink-0",
        className
      ),
      style: { background: styles.bg, color: styles.color },
      children
    }
  );
}
export {
  BadgeChip as B
};
