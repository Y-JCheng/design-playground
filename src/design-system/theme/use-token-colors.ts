"use client";

import { useEffect, useState } from "react";

/**
 * Resolves semantic CSS tokens to concrete colour strings for renderers that
 * cannot read CSS variables (e.g. canvas-based charts). Re-resolves when the
 * `.dark` class on <html> toggles, so charts follow the theme.
 *
 * Pass plain tokens only (chart-series-*, text-*, bg-surface, border-subtle).
 * Alpha tokens built with color-mix() may resolve to a colour format the
 * renderer does not parse.
 */
export function useTokenColors<T extends string>(tokens: readonly T[]) {
  const key = tokens.join("|");
  const [colors, setColors] = useState<Record<T, string> | null>(null);

  useEffect(() => {
    const names = key.split("|") as T[];
    const resolve = () => {
      const probe = document.createElement("span");
      probe.style.display = "none";
      document.body.appendChild(probe);
      const next = {} as Record<T, string>;
      for (const name of names) {
        probe.style.color = `var(--${name})`;
        next[name] = getComputedStyle(probe).color;
      }
      probe.remove();
      setColors(next);
    };

    resolve();
    const observer = new MutationObserver(resolve);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, [key]);

  return colors;
}
