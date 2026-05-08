/**
 * Attachment utility functions — shared across pages (Chat, Documents, etc.)
 */
import { File, FileImage, FileText } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * Format a byte count as a human-readable string.
 * e.g. 0 → "0 B", 2048 → "2.0 KB", 3_145_728 → "3.0 MB"
 */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Return the appropriate Lucide icon component for a given MIME type.
 * Covers images, text/document types, and a generic fallback.
 */
export function getMimeIcon(mimeType: string): LucideIcon {
  if (mimeType.startsWith("image/")) return FileImage;
  if (
    mimeType === "application/pdf" ||
    mimeType.startsWith("text/") ||
    mimeType.includes("text") ||
    mimeType.includes("pdf") ||
    mimeType.includes("document") ||
    mimeType.includes("msword") ||
    mimeType.includes("spreadsheet") ||
    mimeType.includes("presentation")
  )
    return FileText;
  return File;
}
