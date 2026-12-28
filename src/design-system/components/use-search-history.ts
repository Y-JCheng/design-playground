"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

const EVENT = "search-history-change";

/**
 * A short list of recently picked values, kept in localStorage under `storageKey`
 * (newest first, no duplicates, at most `maxItems`). Every component using the same key
 * stays in step, in this tab through a custom event and in other tabs through `storage`.
 * Renders empty on the server and on the first client render, so it never causes a hydration mismatch.
 */
export function useSearchHistory(storageKey: string, maxItems = 5) {
  const subscribe = useCallback((notify: () => void) => {
    window.addEventListener("storage", notify);
    window.addEventListener(EVENT, notify);
    return () => {
      window.removeEventListener("storage", notify);
      window.removeEventListener(EVENT, notify);
    };
  }, []);
  // The raw string is the snapshot: it is stable between reads, an array parsed on each read would not be.
  const raw = useSyncExternalStore(subscribe, () => localStorage.getItem(storageKey) ?? "[]", () => "[]");
  const history = useMemo<string[]>(() => {
    try {
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string").slice(0, maxItems) : [];
    } catch {
      return [];
    }
  }, [raw, maxItems]);

  const write = useCallback(
    (next: string[]) => {
      localStorage.setItem(storageKey, JSON.stringify(next));
      window.dispatchEvent(new Event(EVENT));
    },
    [storageKey],
  );
  const add = useCallback((value: string) => write([value, ...history.filter((v) => v !== value)].slice(0, maxItems)), [history, maxItems, write]);
  const clear = useCallback(() => write([]), [write]);

  return { history, add, clear };
}
