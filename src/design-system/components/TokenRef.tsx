"use client";

import { useEffect, useState } from "react";

export type TokenRefItem = {
  /** CSS custom property, e.g. "--status-error-text". */
  token: string;
  /** Tailwind utility that exposes it, e.g. "text-status-error-text". */
  utility?: string;
  /** Show a colour swatch. Default true; pass false for non-colour tokens (radius…). */
  swatch?: boolean;
};

/** Resolved value of each token on <html>; re-resolves when the .dark class toggles. */
function useResolvedTokens(tokens: string[]) {
  const key = tokens.join("|");
  const [values, setValues] = useState<Record<string, string>>({});

  useEffect(() => {
    const names = key.split("|");
    const resolve = () => {
      const style = getComputedStyle(document.documentElement);
      const next: Record<string, string> = {};
      for (const name of names) next[name] = style.getPropertyValue(name).trim();
      setValues(next);
    };
    resolve();
    const observer = new MutationObserver(resolve);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [key]);

  return values;
}

/** Lists the design tokens a component is built on, with their live value in the current theme. */
export function TokenRef({ items }: { items: TokenRefItem[] }) {
  const values = useResolvedTokens(items.map((i) => i.token));

  return (
    <div data-slot="token-ref" className="overflow-hidden rounded-lg border bg-bg-surface">
      {items.map((item, i) => (
        <div
          key={item.token}
          className={"grid grid-cols-[1.5rem_1fr_1fr_1fr] items-center gap-4 px-4 py-2 text-caption" + (i > 0 ? " border-t" : "")}
        >
          {item.swatch === false ? (
            <span />
          ) : (
            <span
              aria-hidden
              className="size-5 rounded border"
              style={{ background: "var(" + item.token + ")" }}
            />
          )}
          <code className="font-mono text-text-primary">{item.token}</code>
          <code className="font-mono text-text-secondary">{item.utility ?? ""}</code>
          <code className="truncate font-mono text-text-secondary" title={values[item.token]}>
            {values[item.token] ?? ""}
          </code>
        </div>
      ))}
    </div>
  );
}
