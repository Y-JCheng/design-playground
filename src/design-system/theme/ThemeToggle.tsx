"use client";

import { useTheme } from "next-themes";

/** Bare toggle (light <-> dark). Unstyled on purpose; restyle once the design language lands. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      {/* CSS-driven labels avoid a hydration mismatch (theme is unknown on the server) */}
      <span className="dark:hidden">Light</span>
      <span className="hidden dark:inline">Dark</span>
    </button>
  );
}
