import type { ReactNode } from "react";

/** Titled block inside a panel. */
export function DemoSection({ label, description, children }: { label: string; description?: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 border-b py-6 first:pt-0 last:border-b-0">
      <div>
        <h3 className="text-overline text-text-secondary">{label}</h3>
        {description && <p className="mt-2 text-body2 text-text-secondary">{description}</p>}
      </div>
      {children}
    </section>
  );
}

/** Horizontal wrap row for side-by-side variants. */
export function DemoRow({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-4">{children}</div>;
}

export type SizeAdvice = "default" | "ok" | "touch" | "avoid";
export type SizeGuideRow = { size: string; advice: SizeAdvice; note: string };

const ADVICE: Record<SizeAdvice, { label: string; className: string }> = {
  default: { label: "Default", className: "bg-status-success-bg text-status-success-text" },
  ok: { label: "OK", className: "bg-bg-subtle text-text-secondary" },
  touch: { label: "Touch", className: "bg-status-info-bg text-status-info-text" },
  avoid: { label: "Avoid", className: "bg-status-error-bg text-status-error-text" },
};

/**
 * Which size is the default and which to avoid, with the accessibility reason. Placed at the top of
 * every panel that has sizes; the rows live in size-guidance.ts so related components say the same thing.
 */
export function SizeGuide({ rows, basis }: { rows: SizeGuideRow[]; basis: string }) {
  return (
    <DemoSection label="Which size to use" description={basis}>
      <div className="overflow-x-auto rounded-lg bg-bg-surface">
        <table className="w-full min-w-[36rem] text-body2">
          <thead className="text-left text-caption text-text-secondary">
            <tr>
              <th className="w-16 px-4 py-2 font-medium">Size</th>
              <th className="w-28 px-4 py-2 font-medium">Advice</th>
              <th className="px-4 py-2 font-medium">Why</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.size} className="border-t border-border-subtle align-top">
                <td className="px-4 py-2 font-mono">{r.size}</td>
                <td className="px-4 py-2">
                  <span className={`inline-flex rounded-md px-2 text-caption font-medium ${ADVICE[r.advice].className}`}>{ADVICE[r.advice].label}</span>
                </td>
                <td className="px-4 py-2 text-text-secondary">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DemoSection>
  );
}
