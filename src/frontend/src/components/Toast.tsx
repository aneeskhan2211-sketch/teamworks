import { AlertTriangle, CheckCircle, Info, X, XCircle } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { APP_COLORS } from "../utils/appColors";

// ─── Types ────────────────────────────────────────────────────────────────────

export type ToastVariant = "error" | "success" | "info" | "warning";

type ToastOptions = {
  /** Override the category used for throttle grouping (defaults to variant). */
  category?: string;
};

type ToastItem = {
  id: string;
  message: string;
  variant: ToastVariant;
  visible: boolean;
};

type ToastContextValue = {
  addToast: (
    message: string,
    variant: ToastVariant,
    opts?: ToastOptions,
  ) => void;
  dismiss: (id: string) => void;
};

// ─── Constants ────────────────────────────────────────────────────────────────

const MAX_TOASTS = 3;
const AUTO_DISMISS_MS = 5000;
const FADE_MS = 150;
/** Suppress any new toast of the same CATEGORY within this window (ms). */
const CATEGORY_THROTTLE_MS = 5000;

// ─── Context (internal) ───────────────────────────────────────────────────────

const ToastContext = createContext<ToastContextValue | null>(null);

// ─── Variant styling ──────────────────────────────────────────────────────────

const VARIANT_CONFIG: Record<
  ToastVariant,
  { color: string; Icon: React.FC<{ size?: number; className?: string }> }
> = {
  error: {
    color: APP_COLORS.tasks, // red-adjacent
    Icon: XCircle,
  },
  success: {
    color: APP_COLORS.sheets, // green
    Icon: CheckCircle,
  },
  info: {
    color: APP_COLORS.documents, // blue
    Icon: Info,
  },
  warning: {
    color: APP_COLORS.notes, // amber/yellow
    Icon: AlertTriangle,
  },
};

// ─── Simple djb2-variant hash ─────────────────────────────────────────────────

function msgHash(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) + h) ^ s.charCodeAt(i);
  }
  return (h >>> 0).toString(36);
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastsRef = useRef<ToastItem[]>([]);
  const timerMap = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map(),
  );

  /**
   * category → last-shown timestamp.
   * Key is either opts.category or the variant string.
   * Two-level dedup:
   *   L1 — exact match: same hash+variant already visible → skip
   *   L2 — category throttle: same category within 5s → skip
   */
  const categoryFireTime = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    toastsRef.current = toasts;
  }, [toasts]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) =>
      prev.map((t) => (t.id === id ? { ...t, visible: false } : t)),
    );
    const removeTimer = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, FADE_MS + 20);
    timerMap.current.set(`${id}-remove`, removeTimer);
  }, []);

  const addToast = useCallback(
    (message: string, variant: ToastVariant, opts?: ToastOptions) => {
      // ── L1: Exact-match dedup (same message + variant already visible) ──────
      const hash = msgHash(message + variant);
      const isDuplicate = toastsRef.current.some(
        (t) => msgHash(t.message + t.variant) === hash && t.visible,
      );
      if (isDuplicate) return;

      // ── L2: Category-level throttle (same category within CATEGORY_THROTTLE_MS) ─
      const categoryKey = opts?.category ?? variant;
      const now = Date.now();
      const lastFire = categoryFireTime.current.get(categoryKey) ?? 0;
      if (now - lastFire < CATEGORY_THROTTLE_MS) return;
      categoryFireTime.current.set(categoryKey, now);

      const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const newItem: ToastItem = { id, message, variant, visible: true };

      setToasts((prev) => {
        const next = [...prev, newItem];
        // If over the cap, dismiss the oldest before adding the new one.
        if (next.length > MAX_TOASTS) {
          const oldest = next[0];
          const existingTimer = timerMap.current.get(oldest.id);
          if (existingTimer) clearTimeout(existingTimer);
          // Schedule the oldest for removal (non-blocking)
          setTimeout(() => dismiss(oldest.id), 0);
          return next.slice(1);
        }
        return next;
      });

      // Auto-dismiss
      const timer = setTimeout(() => dismiss(id), AUTO_DISMISS_MS);
      timerMap.current.set(id, timer);
    },
    [dismiss],
  );

  // Cleanup all timers on unmount
  useEffect(() => {
    const map = timerMap.current;
    return () => {
      for (const t of map.values()) clearTimeout(t);
    };
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, dismiss }}>
      {children}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  const { addToast } = ctx;
  return {
    error: (msg: string, opts?: ToastOptions) => addToast(msg, "error", opts),
    success: (msg: string, opts?: ToastOptions) =>
      addToast(msg, "success", opts),
    info: (msg: string, opts?: ToastOptions) => addToast(msg, "info", opts),
    warning: (msg: string, opts?: ToastOptions) =>
      addToast(msg, "warning", opts),
  };
}

// ─── Singleton toast object (callable from outside React tree) ────────────────

type ToastAPI = {
  error: (msg: string, opts?: ToastOptions) => void;
  success: (msg: string, opts?: ToastOptions) => void;
  info: (msg: string, opts?: ToastOptions) => void;
  warning: (msg: string, opts?: ToastOptions) => void;
};

let _addToast:
  | ((msg: string, v: ToastVariant, opts?: ToastOptions) => void)
  | null = null;

/** Call toast.error/success/info/warning from anywhere — including outside React components. */
export const toast: ToastAPI = {
  error: (msg, opts) => _addToast?.(msg, "error", opts),
  success: (msg, opts) => _addToast?.(msg, "success", opts),
  info: (msg, opts) => _addToast?.(msg, "info", opts),
  warning: (msg, opts) => _addToast?.(msg, "warning", opts),
};

/**
 * Internal bridge component — registers the singleton reference.
 * Rendered once inside ToastProvider.
 */
function ToastBridge() {
  const { addToast } = useContext(ToastContext)!;
  useEffect(() => {
    _addToast = addToast;
    return () => {
      _addToast = null;
    };
  }, [addToast]);
  return null;
}

// Patch ToastProvider to include the bridge (re-export wraps the original).
// We embed ToastBridge inside the provider children instead.

// ─── Container ────────────────────────────────────────────────────────────────

function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  return (
    <>
      {/* Register singleton bridge */}
      <ToastBridge />
      {/* Fixed overlay — never causes layout shift */}
      <div
        aria-live="assertive"
        aria-atomic="false"
        className="fixed bottom-4 right-4 z-[9999] flex flex-col-reverse gap-2 pointer-events-none"
        style={{
          maxWidth: "min(360px, calc(100vw - 32px))",
          minWidth: "min(300px, calc(100vw - 32px))",
        }}
      >
        {toasts.map((t) => {
          const { color, Icon } = VARIANT_CONFIG[t.variant];
          return (
            <div
              key={t.id}
              role="alert"
              data-ocid="toast-item"
              className="pointer-events-auto flex items-start gap-3 bg-card border border-border rounded-xl shadow-lg px-4 py-3"
              style={{
                opacity: t.visible ? 1 : 0,
                transition: `opacity ${FADE_MS}ms ease`,
                borderLeft: `3px solid ${color}`,
              }}
            >
              <span
                className="flex-shrink-0 mt-0.5"
                aria-hidden="true"
                style={{ color }}
              >
                <Icon size={16} />
              </span>
              <span className="flex-1 min-w-0 text-[13px] text-foreground leading-snug break-words">
                {t.message}
              </span>
              <button
                type="button"
                onClick={() => onDismiss(t.id)}
                aria-label="Dismiss notification"
                className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center text-muted-foreground hover:text-foreground mt-0.5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                style={{ transition: `opacity ${FADE_MS}ms ease` }}
              >
                <X size={12} />
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
