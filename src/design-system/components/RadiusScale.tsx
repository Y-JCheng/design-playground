/**
 * Reference sheet of the radius rule (tokens/theme.css):
 * the scale, control radius by height, small boxes, containers and nesting.
 * Class names are written out in full: Tailwind cannot detect built strings.
 */
import { DownloadIcon } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/design-system/components/Input";
import { BUTTON_SIZES, Button } from "./Button";

const SCALE = [
  { name: "sm", cls: "rounded-sm", px: 4, use: "Small boxes: checkbox (16px), chips, tooltip" },
  { name: "md", cls: "rounded-md", px: 8, use: "Controls xs (24px), menu and list items" },
  { name: "lg", cls: "rounded-lg", px: 12, use: "Controls sm/md (32–40px): button, input, select · popover, menu" },
  { name: "xl", cls: "rounded-xl", px: 16, use: "Controls lg/xl (48–56px) · card, dialog, sheet" },
  { name: "full", cls: "rounded-full", px: null, use: "Pills, avatars, switch, radio" },
] as const;

const CONTROL_RADIUS = { xs: 8, sm: 12, md: 12, lg: 16, xl: 16 } as const;

function Heading({ children }: { children: string }) {
  return <p className="mb-2 text-subtitle2 text-text-primary">{children}</p>;
}

export function RadiusScale() {
  return (
    <div className="flex flex-col gap-8 bg-bg-surface p-6 text-text-primary">
      <section>
        <Heading>Scale</Heading>
        <div className="flex flex-col divide-y divide-border-subtle">
          {SCALE.map((r) => (
            <div key={r.name} className="grid grid-cols-[7rem_4rem_5rem_1fr] items-center gap-4 py-2 text-body2">
              <span className="font-mono">{r.cls}</span>
              <span className="tabular-nums">{r.px === null ? "9999px" : r.px + "px"}</span>
              <div data-radius={r.name} data-px={r.px ?? ""} className={`size-12 border-2 border-ai-accent-primary bg-ai-accent-tint ${r.cls}`} />
              <span className="text-text-secondary">{r.use}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <Heading>Controls: radius follows height</Heading>
        <p className="mb-3 text-body2 text-text-secondary">
          Same height → same radius, so a button next to an input reads as one family. xs 8 · sm/md 12 · lg/xl 16px.
        </p>
        <div className="flex flex-wrap items-end gap-4">
          {BUTTON_SIZES.map((s) => (
            <div key={s} className="flex flex-col items-start gap-2">
              <Button size={s} data-control={s}>
                <DownloadIcon data-icon="inline-start" /> {s}
              </Button>
              <span className="font-mono text-caption text-text-secondary">{CONTROL_RADIUS[s]}px</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex max-w-md items-center gap-2" data-demo="input-row">
          <Input placeholder="Search orders" aria-label="Search orders" />
          <Button>Search</Button>
        </div>
      </section>

      <section>
        <Heading>Small boxes</Heading>
        <p className="mb-3 text-body2 text-text-secondary">
          A 16px checkbox would look almost round with a control radius. Boxes keep the same ~25–35% radius-to-height
          ratio instead: 16px box → 4px.
        </p>
        <label className="flex items-center gap-2 text-body2">
          <Checkbox defaultChecked aria-label="Include archived" /> Include archived
        </label>
      </section>

      <section>
        <Heading>Containers & nesting</Heading>
        <p className="mb-3 text-body2 text-text-secondary">
          Containers use xl (16px) — never less round than the largest control inside them. A nested corner is the
          outer radius minus the padding between them, so the two curves stay parallel.
        </p>
        <div data-demo="nesting" className="w-72 rounded-xl border border-border-subtle bg-bg-canvas p-1">
          <div data-inner className="rounded-lg bg-bg-surface p-3 text-body2">
            Card 16px − padding 4px = inner 12px
          </div>
        </div>
      </section>
    </div>
  );
}
