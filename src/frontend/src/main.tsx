import { InternetIdentityProvider } from "@caffeineai/core-infrastructure";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ReactDOM from "react-dom/client";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";
import "./index.css";

BigInt.prototype.toJSON = function () {
  return this.toString();
};

declare global {
  interface BigInt {
    toJSON(): string;
  }
}

// Pre-mount error handler: catches module evaluation failures before React mounts.
// These errors bypass ErrorBoundary entirely, producing a silent blank page.
// This handler renders a visible fallback directly into the DOM instead.
(function installPreMountErrorHandler() {
  const showFallback = (message?: string) => {
    const root = document.getElementById("root");
    if (!root || root.childElementCount > 0) return; // already mounted
    const msgHtml = message
      ? `<p style="font-size:0.75rem;color:rgba(255,255,255,0.35);margin-bottom:16px;word-break:break-word">${message}</p>`
      : "";
    root.innerHTML = `<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:sans-serif;background:oklch(0.15 0.02 264)"><div style="text-align:center;max-width:320px;padding:0 24px"><p style="font-size:1rem;color:rgba(255,255,255,0.7);margin-bottom:12px">TeamWorks failed to start.</p>${msgHtml}<button onclick="location.reload()" style="font-size:0.875rem;color:rgba(96,165,250,0.9);text-decoration:underline;background:none;border:none;cursor:pointer">Refresh to retry</button></div></div>`;
  };

  window.addEventListener("error", (e) => {
    // Only intercept module-level errors before React has mounted
    if (document.getElementById("root")?.childElementCount === 0) {
      showFallback(e.message);
    }
  });

  window.addEventListener("unhandledrejection", (e) => {
    if (document.getElementById("root")?.childElementCount === 0) {
      const msg =
        e.reason instanceof Error ? e.reason.message : String(e.reason);
      showFallback(msg);
    }
  });
})();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

try {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <InternetIdentityProvider>
          <App />
        </InternetIdentityProvider>
      </QueryClientProvider>
    </ErrorBoundary>,
  );
} catch (err) {
  // Last-resort fallback: surface a visible message instead of a blank page.
  const root = document.getElementById("root");
  if (root) {
    root.innerHTML = `<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:sans-serif;color:#888;background:#0f1117"><div style="text-align:center"><p style="font-size:1rem;margin-bottom:.5rem">TeamWorks failed to start.</p><button onclick="location.reload()" style="font-size:.875rem;color:#60a5fa;text-decoration:underline;background:none;border:none;cursor:pointer">Refresh to retry</button></div></div>`;
  }
  if (typeof console !== "undefined") {
    console.error("[TeamWorks] Failed to mount React app:", err);
  }
}
