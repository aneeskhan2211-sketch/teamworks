/**
 * PageSkeleton — Suspense fallback for lazy-loaded pages.
 *
 * Fills the available space with a quiet, neutral placeholder.
 * No spinners, no bouncing, no layout shift — just an opacity fade-in
 * that disappears the moment the real page is ready.
 */
export default function PageSkeleton() {
  return (
    <div
      className="absolute inset-0 bg-background"
      style={{ opacity: 1 }}
      aria-hidden="true"
    />
  );
}
