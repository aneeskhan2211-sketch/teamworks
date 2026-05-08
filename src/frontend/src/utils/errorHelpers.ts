/**
 * Error classification and message helpers for backend errors.
 *
 * RULES (non-negotiable):
 *  - Never return raw Error.toString(), JSON.stringify(), or stack traces.
 *  - Never pass a raw error object to toast — always call getErrorMessage(err) first.
 *  - All output must be a short, clean human sentence.
 */

// ─── Error kind classification ────────────────────────────────────────────────

export type ErrorKind =
  | "unauthorized"
  | "network"
  | "backend_unavailable"
  | "generic";

/** Extract a raw string representation of any error type for pattern matching. */
function rawString(err: unknown): string {
  if (typeof err === "string") return err;
  if (err instanceof Error) return err.message;
  if (err !== null && typeof err === "object") {
    // ICP reject_message field
    const asRecord = err as Record<string, unknown>;
    if (typeof asRecord.reject_message === "string")
      return asRecord.reject_message;
    if (typeof asRecord.message === "string") return asRecord.message;
  }
  try {
    return String(err);
  } catch {
    return "";
  }
}

export function classifyError(err: unknown): ErrorKind {
  const msg = rawString(err).toLowerCase();

  if (
    msg.includes("unauthorized") ||
    msg.includes("access denied") ||
    msg.includes("permission denied") ||
    msg.includes("not authorized")
  ) {
    return "unauthorized";
  }

  // ICP canister stopped / unavailable codes
  if (
    msg.includes("canister is stopped") ||
    msg.includes("canister stopped") ||
    msg.includes("canister_error") ||
    msg.includes("ic0503") ||
    msg.includes("ic0537") ||
    msg.includes("rejecting the message") ||
    msg.includes("rejected with code 5") ||
    msg.includes("replica error") ||
    msg.includes("call rejected")
  ) {
    return "backend_unavailable";
  }

  // Network / connectivity
  if (
    err instanceof TypeError ||
    msg.includes("networkerror") ||
    msg.includes("failed to fetch") ||
    msg.includes("econnrefused") ||
    msg.includes("network") ||
    msg.includes("timeout") ||
    msg.includes("timed out")
  ) {
    return "network";
  }

  return "generic";
}

// ─── getErrorMessage ──────────────────────────────────────────────────────────

/**
 * Returns a clean, human-readable error message from any thrown value.
 *
 * Handles:
 *   - Error objects          → error.message (stripped of stack)
 *   - strings                → returned as-is
 *   - objects with .message  → object.message
 *   - ICP reject_message     → mapped to friendly sentence
 *   - network / timeout      → friendly sentence
 *   - canister stopped       → friendly sentence
 *   - everything else        → generic fallback
 *
 * @param err - The caught error (any type)
 */
export function getErrorMessage(err: unknown): string {
  const kind = classifyError(err);

  if (kind === "unauthorized") {
    return "You don't have permission to perform this action.";
  }
  if (kind === "backend_unavailable") {
    return "Service is temporarily unavailable. Please try again.";
  }
  if (kind === "network") {
    const msg = rawString(err).toLowerCase();
    if (msg.includes("timeout") || msg.includes("timed out")) {
      return "Connection timed out. Please check your connection.";
    }
    return "Connection error — please check your network and try again.";
  }

  // Generic: try to surface a safe message fragment if available
  if (err instanceof Error && err.message && err.message.length < 120) {
    // Only surface short, likely-human messages — not raw ICP rejection blobs
    const m = err.message;
    // Reject anything that looks like a raw system error
    if (
      !m.includes("IC0") &&
      !m.includes("canister") &&
      !m.includes("replica") &&
      !m.includes("reject") &&
      !m.includes("{") &&
      !m.includes("[")
    ) {
      return m;
    }
  }

  return "Something went wrong. Please try again.";
}

// ─── toastMessage (legacy label-based API — preserved for existing call sites) ─

/**
 * Returns a user-friendly toast message.
 * If `label` is provided, incorporates it into the generic fallback.
 *
 * @param err   - The caught error
 * @param label - Short description of the failing action, e.g. "load tasks"
 */
export function toastMessage(err: unknown, label: string): string {
  const kind = classifyError(err);
  if (kind === "unauthorized")
    return "You don't have permission to perform this action.";
  if (kind === "backend_unavailable")
    return "Service is temporarily unavailable. Please try again.";
  if (kind === "network") {
    const msg = rawString(err).toLowerCase();
    if (msg.includes("timeout") || msg.includes("timed out")) {
      return "Connection timed out. Please check your connection.";
    }
    return "Connection error — please check your network and try again.";
  }
  return `Could not ${label} — please try again.`;
}

// ─── Global error throttle ─────────────────────────────────────────────────────
// Prevents the same error category from spawning multiple toasts within 5s.
// Note: ToastProvider also enforces category-level throttling internally.
// This helper is for components that want to check before even calling toast.

const _lastFireTime = new Map<string, number>();
const ERROR_THROTTLE_MS = 5000;

/**
 * Returns true if this error category was already reported in the last 5 seconds.
 * Callers should skip calling toast.error() when this returns true.
 */
export function isErrorThrottled(key: string): boolean {
  const now = Date.now();
  const last = _lastFireTime.get(key) ?? 0;
  if (now - last < ERROR_THROTTLE_MS) return true;
  _lastFireTime.set(key, now);
  return false;
}

/**
 * Throttled toast helper — wraps a toast.error() call with deduplication.
 * If the same key has fired recently, this is a no-op.
 *
 * @param toastFn - The toast.error function
 * @param err     - The caught error
 * @param label   - Action label for the message
 * @param key     - Dedup key (defaults to classifyError result)
 */
export function throttledError(
  toastFn: (msg: string) => void,
  err: unknown,
  label: string,
  key?: string,
): void {
  const kind = classifyError(err);
  const dedupKey = key ?? kind;
  if (isErrorThrottled(dedupKey)) return;
  toastFn(toastMessage(err, label));
}
