"use client";

/**
 * Reference sheet of the glass surface (tokens/glass.css): where it is used,
 * how it looks over a busy backdrop, its measured contrast over the worst
 * possible backdrops, and its fallbacks.
 * Class names are written out in full: Tailwind cannot detect built strings.
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { contrast, over, pixel } from "../theme/contrast";

/** Busy, high-contrast backdrop: stripes of dark, light and saturated colour. */
function Stage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={"relative overflow-hidden rounded-xl border border-border-subtle " + className}>
      <div aria-hidden className="absolute inset-0 flex">
        <div className="flex-1 bg-text-primary" />
        <div className="flex-1 bg-chart-series-1" />
        <div className="flex-1 bg-bg-surface" />
        <div className="flex-1 bg-chart-series-3" />
        <div className="flex-1 bg-brand-accent" />
        <div className="flex-1 bg-text-primary" />
      </div>
      <div className="relative flex flex-wrap items-start gap-6 p-6">{children}</div>
    </div>
  );
}

export function GlassSamples() {
  return (
    <Stage>
      <div data-glass="tooltip" className="glass rounded-md px-3 py-1.5 text-xs text-text-primary">
        Updated 2 minutes ago
      </div>
      <div data-glass="toast" className="glass flex w-72 flex-col gap-1 rounded-xl p-4">
        <p className="text-subtitle2 text-text-primary">Export finished</p>
        <p className="text-body2 text-text-secondary">3,204 orders were written to the report.</p>
      </div>
      <div data-glass="dialog" className="glass flex w-80 flex-col gap-2 rounded-xl p-6">
        <p className="text-h6 text-text-primary">Archive this order?</p>
        <p className="text-body2 text-text-secondary">It moves to the archive and stops appearing in Pending tasks.</p>
      </div>
    </Stage>
  );
}

const TEXTS = [
  { token: "text-primary", cls: "text-text-primary" },
  { token: "text-secondary", cls: "text-text-secondary" },
] as const;

const BACKDROPS = [
  { name: "black", rgb: [0, 0, 0, 1] },
  { name: "white", rgb: [255, 255, 255, 1] },
] as const;

function ContrastCell({ text, backdrop }: { text: (typeof TEXTS)[number]; backdrop: (typeof BACKDROPS)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const cs = getComputedStyle(el);
      // the fill is mostly opaque: flatten it onto the worst-case backdrop
      const behind = over(pixel(cs.backgroundColor), [...backdrop.rgb]);
      setRatio(contrast(behind, pixel(cs.color)));
    };
    measure();
    const mo = new MutationObserver(measure);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, [backdrop]);

  return (
    <div
      ref={ref}
      data-glass-contrast={`${text.token}/${backdrop.name}`}
      data-ratio={ratio?.toFixed(2)}
      className={"glass rounded-md px-3 py-2 text-body2 " + text.cls}
    >
      <span className="font-mono tabular-nums">{ratio ? `${ratio.toFixed(2)}:1` : "…"}</span>
      <span className="ml-2 rounded bg-status-success-bg px-1 text-caption text-status-success-text">
        {ratio !== null && ratio >= 4.5 ? "AA" : "…"}
      </span>
    </div>
  );
}

export function GlassContrast() {
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-[7rem_repeat(2,minmax(0,1fr))] gap-3">
        <span />
        {BACKDROPS.map((b) => (
          <p key={b.name} className="font-mono text-caption text-text-secondary">
            over pure {b.name}
          </p>
        ))}
        {TEXTS.map((t) => (
          <div key={t.token} className="contents">
            <p className="self-center font-mono text-caption text-text-secondary">{t.token}</p>
            {BACKDROPS.map((b) => (
              <div
                key={b.name}
                className={"rounded-md p-3 " + (b.name === "black" ? "bg-black" : "bg-white")}
              >
                <ContrastCell text={t} backdrop={b} />
              </div>
            ))}
          </div>
        ))}
      </div>
      <ul className="list-disc space-y-0.5 pl-5 text-body2 text-text-secondary">
        <li>
          The glass fill is as transparent as it can be while text-primary and text-secondary still reach 4.5:1 over
          the worst backdrop (pure black in light mode, pure white in dark mode).
        </li>
        <li>Use only text-primary and text-secondary on glass. text-disabled, status and brand colours are not checked.</li>
      </ul>
    </div>
  );
}

export function GlassRules() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-border-subtle bg-bg-surface p-4">
          <p className="mb-2 text-subtitle2 text-status-success-text">Use on (not interactive)</p>
          <ul className="list-disc space-y-0.5 pl-5 text-body2 text-text-secondary">
            <li>Tooltip, hover card</li>
            <li>Toast</li>
            <li>Dialog</li>
          </ul>
        </div>
        <div className="rounded-lg border border-border-subtle bg-bg-surface p-4">
          <p className="mb-2 text-subtitle2 text-status-error-text">Never on</p>
          <ul className="list-disc space-y-0.5 pl-5 text-body2 text-text-secondary">
            <li>Buttons, inputs, any control</li>
            <li>Menus, popovers, dropdowns (they hold controls)</li>
            <li>Drawer, sidebar, tables</li>
          </ul>
        </div>
      </div>
      <div
        data-glass-fallback
        className="w-fit rounded-xl border border-border-subtle bg-bg-surface p-4 text-body2 text-text-secondary"
      >
        <span className="font-mono text-caption text-text-primary">Fallback</span> — with “reduce transparency”, no
        backdrop-filter support, or forced colors (high contrast), glass becomes this solid surface.
      </div>
    </div>
  );
}
