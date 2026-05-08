/**
 * usePolling
 *
 * Runs an async fetch function on a fixed interval.
 *
 * - Pauses automatically when the document tab is hidden
 * - Fires one immediate fetch when the tab becomes visible again
 * - Clears the interval on unmount
 *
 * Usage:
 *   const { refresh } = usePolling(myFetchFn, 30_000, isReady)
 */
import { useCallback, useEffect, useRef } from "react";

interface UsePollingResult {
  /** Manually trigger a single fetch outside the interval */
  refresh: () => void;
}

export function usePolling(
  fetchFn: () => Promise<void>,
  intervalMs = 30_000,
  enabled = true,
): UsePollingResult {
  const fetchRef = useRef(fetchFn);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const mountedRef = useRef(true);

  // Always use the latest fetchFn without restarting the effect
  useEffect(() => {
    fetchRef.current = fetchFn;
  }, [fetchFn]);

  const runFetch = useCallback(() => {
    if (!mountedRef.current) return;
    void fetchRef.current();
  }, []);

  const startInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (!document.hidden) runFetch();
    }, intervalMs);
  }, [intervalMs, runFetch]);

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      stopInterval();
      return;
    }

    startInterval();

    function handleVisibilityChange() {
      if (!document.hidden) {
        // Tab became visible — fetch immediately and restart interval
        runFetch();
        startInterval();
      } else {
        // Tab hidden — pause interval to avoid wasted canister calls
        stopInterval();
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopInterval();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [enabled, startInterval, stopInterval, runFetch]);

  return { refresh: runFetch };
}
