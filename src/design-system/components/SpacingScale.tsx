/**
 * Reference sheet of the spacing scale: Tailwind's own 4px steps, grouped by
 * what each range is for. Each bar's width is the live utility value.
 * Class names are written out in full: Tailwind cannot detect built strings.
 */
const tiers = [
  {
    name: "Inside a component",
    zh: "元件內部",
    use: "Icon ↔ label, badge and tag padding, label ↔ input",
    steps: [
      { step: "1", cls: "w-1", px: 4 },
      { step: "2", cls: "w-2", px: 8 },
    ],
  },
  {
    name: "Between related elements",
    zh: "相關元素之間",
    use: "Form fields, button groups, items in a list or toolbar",
    steps: [
      { step: "3", cls: "w-3", px: 12 },
      { step: "4", cls: "w-4", px: 16 },
    ],
  },
  {
    name: "Blocks",
    zh: "區塊",
    use: "Card and dialog padding, gaps between cards and groups",
    steps: [
      { step: "5", cls: "w-5", px: 20 },
      { step: "6", cls: "w-6", px: 24 },
      { step: "8", cls: "w-8", px: 32 },
    ],
  },
  {
    name: "Page",
    zh: "頁面層級",
    use: "Between page sections, header ↔ content, empty states (prefer gap-section)",
    steps: [
      { step: "10", cls: "w-10", px: 40 },
      { step: "12", cls: "w-12", px: 48 },
      { step: "16", cls: "w-16", px: 64 },
      { step: "20", cls: "w-20", px: 80 },
      { step: "24", cls: "w-24", px: 96 },
    ],
  },
] as const;

export function SpacingScale() {
  return (
    <div className="bg-bg-surface p-6 text-text-primary">
      <div className="grid grid-cols-[4rem_4rem_8rem_1fr] items-center gap-x-4 border-b border-border-subtle pb-2 text-caption text-text-secondary">
        <span>step</span>
        <span>px</span>
        <span>width</span>
        <span>utilities</span>
      </div>
      {tiers.map((tier) => (
        <div key={tier.name} data-tier={tier.name} className="border-b border-border-subtle py-3 last:border-b-0">
          <p className="text-subtitle2">
            {tier.name} <span className="text-text-secondary">· {tier.zh}</span>
          </p>
          <p className="mb-2 text-caption text-text-secondary">{tier.use}</p>
          {tier.steps.map((s) => (
            <div key={s.step} className="grid grid-cols-[4rem_4rem_8rem_1fr] items-center gap-x-4 py-1 text-body2">
              <span className="font-mono">{s.step}</span>
              <span className="tabular-nums">{s.px}px</span>
              <div data-step={s.step} data-px={s.px} className={`h-3 rounded-sm bg-ai-accent-primary ${s.cls}`} />
              <span className="font-mono text-caption text-text-secondary">
                gap-{s.step} · p-{s.step}
              </span>
            </div>
          ))}
        </div>
      ))}
      <p className="pt-3 text-caption text-text-secondary">
        Any multiple of 4px works (gap-7 = 28px, p-14 = 56px). Values off the 4px grid, such as p-[13px], are not allowed.
      </p>
    </div>
  );
}
