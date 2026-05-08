import { cn } from "@/lib/utils";
import { PRIORITY_COLORS, ROLE_BADGE_COLORS } from "../utils/appColors";

type BadgeVariant =
  | "priority-high"
  | "priority-medium"
  | "priority-low"
  | "role-owner"
  | "role-admin"
  | "role-member"
  | "role-viewer"
  | "label"
  | "tag";

const PRIORITY_STYLES: Record<string, { bg: string; color: string }> = {
  "priority-high": {
    bg: PRIORITY_COLORS.high.bg,
    color: PRIORITY_COLORS.high.text,
  },
  "priority-medium": {
    bg: PRIORITY_COLORS.medium.bg,
    color: PRIORITY_COLORS.medium.text,
  },
  "priority-low": {
    bg: PRIORITY_COLORS.low.bg,
    color: PRIORITY_COLORS.low.text,
  },
  label: { bg: "oklch(0.94 0.015 264)", color: "oklch(0.45 0.02 264)" },
  tag: { bg: "oklch(0.94 0.015 264)", color: "oklch(0.45 0.02 264)" },
};

function getVariantStyles(variant: BadgeVariant): {
  bg: string;
  color: string;
} {
  if (variant.startsWith("role-")) {
    const roleKey = variant.replace("role-", "");
    const roleColor = ROLE_BADGE_COLORS[roleKey];
    if (roleColor) {
      return { bg: roleColor.bg, color: roleColor.text };
    }
  }
  return PRIORITY_STYLES[variant] ?? PRIORITY_STYLES.label;
}

export function BadgeChip({
  variant = "label",
  children,
  className,
  customColor,
}: {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  customColor?: { bg: string; color: string };
}) {
  const styles = customColor ?? getVariantStyles(variant);
  return (
    <span
      className={cn(
        "inline-flex items-center h-5 px-2 rounded-full text-[11px] font-semibold leading-none flex-shrink-0",
        className,
      )}
      style={{ background: styles.bg, color: styles.color }}
    >
      {children}
    </span>
  );
}
