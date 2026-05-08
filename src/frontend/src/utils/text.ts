/**
 * Text utility functions — shared across pages.
 */

/**
 * Generate uppercase initials from a full name.
 * e.g. "John Doe" → "JD", "Alice" → "A", "" → "?"
 */
export function getInitials(name: string): string {
  if (!name || !name.trim()) return "?";
  return name
    .trim()
    .split(/\s+/)
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
