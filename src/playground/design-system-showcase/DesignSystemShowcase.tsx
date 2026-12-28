"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Input } from "@/design-system/components/Input";
import { cn } from "@/lib/utils";
import { TokenRef } from "@/design-system/components/TokenRef";
import { CATEGORIES, DEFAULT_PANEL_KEY, PANELS, PANEL_TOKENS } from "./registry";

/** Design system showcase: searchable sidebar of panels, one component group per panel. */
export function DesignSystemShowcase() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [query, setQuery] = useState("");

  const activeKey = params.get("panel") ?? DEFAULT_PANEL_KEY;
  const panel = PANELS.find((p) => p.key === activeKey) ?? PANELS.find((p) => p.key === DEFAULT_PANEL_KEY)!;
  const category = CATEGORIES.find((c) => c.key === panel.category);
  const Panel = panel.component;
  const tokens = PANEL_TOKENS[panel.key];

  const grouped = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATEGORIES.map((c) => ({
      ...c,
      items: PANELS.filter((p) => p.category === c.key && (!q || p.label.toLowerCase().includes(q))),
    })).filter((c) => c.items.length > 0);
  }, [query]);

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] bg-bg-canvas">
      <aside className="sticky top-0 flex h-[calc(100vh-3.5rem)] w-60 shrink-0 flex-col border-r bg-bg-surface">
        <div className="flex flex-col gap-2 p-4">
          <span className="text-subtitle1 font-semibold">Design System</span>
          <span className="text-caption text-text-secondary">shadcn · Plush Minimal × Aqua Splash</span>
          <Input
            className="mt-2"
            placeholder="Search components…"
            aria-label="Search components"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <nav className="flex-1 overflow-y-auto pb-4">
          {grouped.map((c) => (
            <div key={c.key} className="py-2">
              <div className="px-4 py-2 text-overline text-text-secondary">{c.label}</div>
              {c.items.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => router.push(pathname + "?panel=" + p.key)}
                  aria-current={p.key === panel.key ? "page" : undefined}
                  className={cn(
                    "block w-full px-4 py-1 text-left hover:bg-bg-subtle",
                    p.key === panel.key && "bg-bg-subtle font-medium",
                  )}
                >
                  <span className="text-body2">{p.label}</span>
                </button>
              ))}
            </div>
          ))}
          {grouped.length === 0 && <p className="px-4 text-body2 text-text-secondary">No match</p>}
        </nav>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="border-b bg-bg-surface px-page py-4">
          <div className="text-caption text-text-secondary">{category?.label}</div>
          <h1 className="text-h5">{panel.label}</h1>
        </header>
        <main className="px-page py-6">
          <Panel />
          {tokens && (
            <section className="mt-8 flex flex-col gap-4">
              <h3 className="text-overline text-text-secondary">Tokens</h3>
              <TokenRef items={tokens} />
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
