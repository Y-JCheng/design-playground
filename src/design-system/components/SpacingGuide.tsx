/**
 * Spacing usage guide: the responsive layout values (px-page, gap-section,
 * the desktop: breakpoint), the proximity principle, and do/don't rules.
 * Class names are written out in full: Tailwind cannot detect built strings.
 */
import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Layout values that change with the viewport                         */
/* ------------------------------------------------------------------ */

const LAYOUT = [
  { name: "page", cls: "w-page", mobile: 20, desktop: 40, use: "Page left/right margin — px-page" },
  { name: "section", cls: "w-section", mobile: 32, desktop: 48, use: "Between page sections — gap-section, mt-section" },
] as const;

export function LayoutSpacing() {
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg border border-border-subtle bg-bg-surface p-4">
        <div className="grid grid-cols-[6rem_5rem_5rem_1fr] items-center gap-x-4 border-b border-border-subtle pb-2 text-caption text-text-secondary">
          <span>name</span>
          <span>&lt;900px</span>
          <span>≥900px</span>
          <span>live</span>
        </div>
        {LAYOUT.map((l) => (
          <div key={l.name} className="grid grid-cols-[6rem_5rem_5rem_1fr] items-center gap-x-4 py-2 text-body2">
            <span className="font-mono">{l.name}</span>
            <span className="tabular-nums">{l.mobile}px</span>
            <span className="tabular-nums">{l.desktop}px</span>
            <div className="flex items-center gap-3">
              <div data-layout={l.name} data-mobile={l.mobile} data-desktop={l.desktop} className={`h-3 shrink-0 rounded-sm bg-ai-accent-primary ${l.cls}`} />
              <span className="text-caption text-text-secondary">{l.use}</span>
            </div>
          </div>
        ))}
      </div>

      <div>
        <p className="mb-2 text-caption text-text-secondary">
          Anything else that changes at 900px is written where it is used, with the{" "}
          <code className="font-mono text-text-primary">desktop:</code> breakpoint:{" "}
          <code className="font-mono text-text-primary">gap-3 desktop:gap-4</code>
        </p>
        <div data-demo="desktop-gap" className="flex gap-3 rounded-lg bg-bg-subtle px-page py-3 desktop:gap-4">
          {["A", "B", "C"].map((label) => (
            <div key={label} className="flex size-10 items-center justify-center rounded-md bg-bg-surface text-body2">
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Proximity: inner spacing < outer spacing                             */
/* ------------------------------------------------------------------ */

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div data-field className="flex flex-col gap-1">
      <span className="text-subtitle2 text-text-primary">{label}</span>
      <span className="rounded-md border border-border-subtle bg-bg-surface px-3 py-2 text-body2 text-text-secondary">{value}</span>
    </div>
  );
}

/** Annotation centred in the gap above its parent; `at` is half the gap. */
function Gap({ px, label, at }: { px: number; label: string; at: string }) {
  return (
    <span
      className={`pointer-events-none absolute -right-2 flex translate-x-full -translate-y-1/2 items-center gap-1 font-mono text-caption whitespace-nowrap text-ai-accent-text ${at}`}
    >
      <span className="h-px w-3 bg-ai-accent-primary" />
      {label} · {px}px
    </span>
  );
}

export function ProximityDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="max-w-sm pr-40">
        <div data-demo="proximity" className="flex flex-col gap-10">
          <div data-group className="relative flex flex-col gap-4">
            <p className="text-overline text-text-secondary">Shipping</p>
            <Field label="Recipient" value="Lin Mei-Hua" />
            <div className="relative">
              <Field label="City" value="Taipei" />
              <Gap px={16} label="gap-4" at="-top-2" />
            </div>
          </div>
          <div data-group className="relative flex flex-col gap-4">
            <Gap px={40} label="gap-10" at="-top-5" />
            <p className="text-overline text-text-secondary">Billing</p>
            <Field label="Company" value="Aqua Labs Ltd." />
          </div>
        </div>
      </div>
      <ul className="list-disc space-y-0.5 pl-5 text-body2 text-text-secondary">
        <li>Label ↔ its input: <code className="font-mono text-text-primary">gap-1</code> (4px) — they read as one unit.</li>
        <li>Field ↔ field: <code className="font-mono text-text-primary">gap-4</code> (16px).</li>
        <li>Group ↔ group: <code className="font-mono text-text-primary">gap-10</code> (40px). Each level is clearly larger than the one inside it.</li>
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Do / don't                                                           */
/* ------------------------------------------------------------------ */

function Rule({ good, bad, why }: { good: ReactNode; bad: ReactNode; why: string }) {
  return (
    <div className="grid gap-1 border-b border-border-subtle py-2 last:border-b-0 sm:grid-cols-[1fr_1fr_1.3fr] sm:gap-4">
      <code className="font-mono text-caption text-text-primary">
        <span className="mr-2 font-sans text-status-success-text">Do</span>
        {good}
      </code>
      <code className="font-mono text-caption text-text-secondary">
        <span className="mr-2 font-sans text-status-error-text">Don&apos;t</span>
        {bad}
      </code>
      <p className="text-body2 text-text-secondary">{why}</p>
    </div>
  );
}

export function SpacingRules() {
  return (
    <div data-rules className="rounded-lg border border-border-subtle bg-bg-surface px-4 py-1">
      <Rule good="gap-4" bad="p-[13px] · mt-[18px]" why="Stay on the 4px scale; arbitrary values drift from the design." />
      <Rule good="flex flex-col gap-4" bad="each child mb-4" why="Spacing between siblings belongs to the parent (gap / space-y), not to each child." />
      <Rule good="<Card className=… />  parent sets gap" bad="component with its own mt-6" why="Components carry no outer margin; the layout around them decides." />
      <Rule good="px-page · gap-section" bad="px-5 desktop:px-10 on every page" why="Use the named layout values so every page shares one margin." />
    </div>
  );
}
