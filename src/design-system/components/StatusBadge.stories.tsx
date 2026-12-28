import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { contrast, over, pixel } from "../theme/contrast";
import { StatusBadge } from "./StatusBadge";

const meta = preview.meta({
  component: StatusBadge,
  args: { children: "Status" },
});

export const Info = meta.story({
  args: { status: "info", children: "Info" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Info")).toHaveAttribute("data-status", "info");
  },
});
export const Success = meta.story({ args: { status: "success", children: "Success" } });
export const Warning = meta.story({ args: { status: "warning", children: "Warning" } });
export const ErrorState = meta.story({
  name: "Error",
  args: { status: "error", children: "Error" },
});
export const Neutral = meta.story({ args: { status: "neutral", children: "Neutral" } });
export const AI = meta.story({ args: { status: "ai", children: "AI insight" } });

const renderAll = () => (
  <div className="flex flex-wrap gap-2 rounded-xl bg-bg-surface p-4">
    <StatusBadge status="info">Info</StatusBadge>
    <StatusBadge status="success">Success</StatusBadge>
    <StatusBadge status="warning">Warning</StatusBadge>
    <StatusBadge status="error">Error</StatusBadge>
    <StatusBadge status="ai">AI insight</StatusBadge>
  </div>
);

export const All = meta.story({ render: renderAll });

export const AllDark = meta.story({
  globals: { theme: "dark" },
  render: renderAll,
});

// colour × size, as in the reference repo: heights 16/20/24/28/32 and a ≥4.5:1 label on every tint
const STATUSES = ["info", "success", "warning", "error", "neutral", "ai"] as const;
const SIZES = { xs: 16, sm: 20, md: 24, lg: 28, xl: 32 } as const;

const matrix = () => (
  <div className="grid gap-2 bg-bg-surface p-4">
    {STATUSES.map((st) => (
      <div key={st} className="flex items-center gap-3">
        {(Object.keys(SIZES) as (keyof typeof SIZES)[]).map((sz) => (
          <StatusBadge key={sz} status={st} size={sz} data-testid={`${st}-${sz}`}>
            {sz}
          </StatusBadge>
        ))}
      </div>
    ))}
  </div>
);

async function expectMatrix(canvasElement: HTMLElement) {
  const problems: string[] = [];
  const page = pixel(getComputedStyle(canvasElement.querySelector(".bg-bg-surface")!).backgroundColor);
  for (const st of STATUSES) {
    for (const [sz, h] of Object.entries(SIZES)) {
      const el = canvasElement.querySelector<HTMLElement>(`[data-testid="${st}-${sz}"]`)!;
      const cs = getComputedStyle(el);
      if (parseFloat(cs.borderTopWidth) !== 0 || !/^(none|rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)/.test(cs.boxShadow) && cs.boxShadow !== "none") problems.push(`${st}-${sz} has a border/ring`);
      if (el.offsetHeight !== h) problems.push(`${st}-${sz} height ${el.offsetHeight}`);
      const bg = over(pixel(getComputedStyle(el).backgroundColor), page);
      const c = contrast(bg, over(pixel(getComputedStyle(el).color), bg));
      if (c < 4.5) problems.push(`${st}-${sz} label ${c.toFixed(2)}`);
    }
  }
  if (problems.length) throw new Error("Badge problems → " + problems.join(", "));
}

export const ColorBySize = meta.story({ render: matrix, play: async ({ canvasElement }) => expectMatrix(canvasElement) });
export const ColorBySizeDark = meta.story({
  globals: { theme: "dark" },
  render: matrix,
  play: async ({ canvasElement }) => expectMatrix(canvasElement),
});

// Colour is never the only cue: with `icon` every status gets its own glyph, and the label still says the status in words.
export const WithIcons = meta.story({
  render: () => (
    <div className="flex flex-wrap gap-2 rounded-xl bg-bg-surface p-4">
      {STATUSES.map((st) => (
        <StatusBadge key={st} status={st} icon data-testid={st}>
          {st}
        </StatusBadge>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const svg = (st: string) => canvas.getByTestId(st).querySelector("svg");
    await expect(svg("neutral")).toBeNull(); // neutral has no status to show
    const shapes = new Set<string>();
    for (const st of ["info", "success", "warning", "error", "ai"]) {
      const icon = svg(st)!;
      await expect(icon).toHaveAttribute("aria-hidden", "true"); // decorative, the text carries the status
      shapes.add(icon.innerHTML);
    }
    await expect(shapes.size).toBe(5); // five different shapes, not five tints of one
    await expect(canvas.getByText("success")).toBeVisible();
  },
});
export const WithIconsDark = WithIcons.extend({ globals: { theme: "dark" } });

export const WithoutIconByDefault = meta.story({
  args: { status: "success", children: "Paid" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Paid").querySelector("svg")).toBeNull();
  },
});
