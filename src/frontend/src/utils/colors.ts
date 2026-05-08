/**
 * Color utility functions — deterministic author/user color assignment.
 */
import { AUTHOR_COLORS } from "./appColors";

/**
 * Return a consistent OKLCH color string for a given identifier (e.g. author name or user ID).
 * The result is deterministic — the same input always produces the same color.
 *
 * Algorithm: sum all char codes, modulo palette length. This is stable, fast, and
 * produces even distribution across the AUTHOR_COLORS palette.
 */
export function getAuthorColor(identifier: string): string {
  if (!identifier) return AUTHOR_COLORS[0];
  let hash = 0;
  for (let i = 0; i < identifier.length; i++) {
    hash = (hash + identifier.charCodeAt(i)) % AUTHOR_COLORS.length;
  }
  return AUTHOR_COLORS[hash];
}
