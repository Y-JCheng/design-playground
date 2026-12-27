import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell } from "@/components/ui/table";
import { contrast, over, pixel } from "../theme/contrast";
import { Alert } from "./Alert";
import { Card } from "./Card";
import { Input } from "./Input";
import { StatusBadge } from "./StatusBadge";
import { Surface } from "./Surface";
import { TableRow } from "./TableRow";

const meta = preview.meta({
  component: Surface,
  parameters: { layout: "padded" },
});

const css = (el: Element) => getComputedStyle(el);
/** True when box-shadow paints something (Tailwind's ring-0 leaves a zero-size shadow behind). */
const hasShadow = (el: Element) => (css(el).boxShadow.match(/-?\d*\.?\d+px/g) ?? []).some((v) => parseFloat(v) !== 0);

// ---------------------------------------------------------------- surface levels

const levels = () => (
  <div className="bg-bg-canvas p-6">
    <div className="grid w-96 gap-4">
      <Surface data-testid="surface">Surface</Surface>
      <Surface level="raised" data-testid="raised">
        Raised
      </Surface>
      <Surface level="surface" data-testid="host" className="grid gap-3">
        <Surface level="inset" padding="sm" data-testid="inset">
          Inset
        </Surface>
        <Input aria-label="Field" placeholder="Search" />
      </Surface>
    </div>
  </div>
);

async function expectLevels(canvasElement: HTMLElement) {
  const q = (id: string) => canvasElement.querySelector<HTMLElement>(`[data-testid="${id}"]`)!;
  const surface = q("surface");
  await expect(parseFloat(css(surface).borderTopLeftRadius)).toBe(16);
  await expect(css(surface).borderTopWidth).toBe("0px");
  await expect(hasShadow(surface)).toBe(false);
  await expect(hasShadow(q("raised"))).toBe(true);
  await expect(parseFloat(css(q("inset")).borderTopLeftRadius)).toBe(12);
  // inset differs from the surface it sits in
  await expect(css(q("inset")).backgroundColor).not.toBe(css(q("host")).backgroundColor);
  // fields on a surface: border ≥ 3:1 (WCAG 1.4.11)
  const behind = pixel(css(q("host")).backgroundColor);
  const field = canvasElement.querySelector<HTMLElement>('[aria-label="Field"]')!;
  field.style.transition = "none";
  const c = contrast(over(pixel(css(field).borderTopColor), behind), behind);
  if (c < 3) throw new Error(`field border on surface ${c.toFixed(2)}`);
  // text on every level ≥ 4.5:1
  for (const id of ["surface", "raised", "inset"]) {
    const el = q(id);
    const t = contrast(over(pixel(css(el).backgroundColor), pixel(css(q("host").parentElement!).backgroundColor)), pixel(css(el).color));
    if (t < 4.5) throw new Error(`${id} text ${t.toFixed(2)}`);
  }
}

export const Levels = meta.story({
  render: levels,
  play: async ({ canvasElement }) => expectLevels(canvasElement),
});

export const LevelsDark = meta.story({
  globals: { theme: "dark" },
  render: levels,
  play: async ({ canvasElement }) => expectLevels(canvasElement),
});

// ---------------------------------------------------------------- card

export const CardLevels = meta.story({
  render: () => (
    <div className="grid w-80 gap-4">
      <Card data-testid="card">
        <CardHeader>
          <CardTitle>Monthly revenue</CardTitle>
        </CardHeader>
      </Card>
      <Card raised data-testid="card-raised">
        <CardHeader>
          <CardTitle>Featured</CardTitle>
        </CardHeader>
      </Card>
    </div>
  ),
  play: async ({ canvas }) => {
    const card = canvas.getByTestId("card");
    await expect(parseFloat(css(card).borderTopLeftRadius)).toBe(16);
    await expect(css(card).borderTopWidth).toBe("0px");
    await expect(hasShadow(card)).toBe(false);
    await expect(hasShadow(card)).toBe(false);
    await expect(hasShadow(canvas.getByTestId("card-raised"))).toBe(true);
  },
});

// ---------------------------------------------------------------- alert

const alerts = () => (
  <div className="grid w-96 gap-3">
    {(["info", "success", "warning", "error"] as const).map((s) => (
      <Alert key={s} status={s} data-testid={`alert-${s}`}>
        <AlertTitle>{s}</AlertTitle>
        <AlertDescription>Something to know.</AlertDescription>
      </Alert>
    ))}
  </div>
);

async function expectAlerts(canvasElement: HTMLElement) {
  const problems: string[] = [];
  const page = pixel(css(canvasElement.ownerDocument.body).backgroundColor);
  for (const s of ["info", "success", "warning", "error"]) {
    const el = canvasElement.querySelector<HTMLElement>(`[data-testid="alert-${s}"]`)!;
    if (!hasShadow(el)) problems.push(`${s} is not raised`);
    if (parseFloat(css(el).borderTopLeftRadius) !== 16) problems.push(`${s} radius`);
    if (parseFloat(css(el).borderTopWidth) > 0 && pixel(css(el).borderTopColor)[3] > 0) problems.push(`${s} has a visible border`);
    const fill = over(pixel(css(el).backgroundColor), page);
    const title = contrast(fill, pixel(css(el.querySelector("[data-slot=alert-title]")!).color));
    const desc = contrast(fill, pixel(css(el.querySelector("[data-slot=alert-description]")!).color));
    if (title < 4.5) problems.push(`${s} title ${title.toFixed(2)}`);
    if (desc < 4.5) problems.push(`${s} description ${desc.toFixed(2)}`);
  }
  if (problems.length) throw new Error("Alert problems → " + problems.join(", "));
}

export const Alerts = meta.story({
  render: alerts,
  play: async ({ canvasElement }) => expectAlerts(canvasElement),
});

export const AlertsDark = meta.story({
  globals: { theme: "dark" },
  render: alerts,
  play: async ({ canvasElement }) => expectAlerts(canvasElement),
});

// ---------------------------------------------------------------- status badge sizes

export const BadgeSizes = meta.story({
  render: () => (
    <div className="flex items-center gap-3">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
        <StatusBadge key={s} size={s} status="success" data-testid={`badge-${s}`}>
          {s}
        </StatusBadge>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const heights = { xs: 16, sm: 20, md: 24, lg: 28, xl: 32 };
    for (const [s, h] of Object.entries(heights)) await expect(canvas.getByTestId(`badge-${s}`).offsetHeight).toBe(h);
  },
});

// ---------------------------------------------------------------- table rows

const tableStory = () => (
  <Table>
    <TableBody>
      <TableRow data-testid="plain">
        <TableCell>Plain</TableCell>
      </TableRow>
      <TableRow data-testid="selected" data-state="selected">
        <TableCell>Selected</TableCell>
      </TableRow>
    </TableBody>
  </Table>
);

async function expectRows(canvas: { getByTestId: (id: string) => HTMLElement }) {
  const plain = canvas.getByTestId("plain");
  const selected = canvas.getByTestId("selected");
  await expect(pixel(css(plain).backgroundColor)[3]).toBe(0);
  await expect(pixel(css(selected).backgroundColor)[3]).toBeGreaterThan(0);
  const page = pixel(css(document.body).backgroundColor);
  const c = contrast(over(pixel(css(selected).backgroundColor), page), pixel(css(selected).color));
  if (c < 4.5) throw new Error(`selected row text ${c.toFixed(2)}`);
  // hover mixes ink into the row (cannot trigger :hover here, so the rule is checked by its class)
  await expect(plain.className).toContain("hover:[--_mix:var(--state-hover)]");
}

export const TableRows = meta.story({
  render: tableStory,
  play: async ({ canvas }) => expectRows(canvas),
});

export const TableRowsDark = meta.story({
  globals: { theme: "dark" },
  render: tableStory,
  play: async ({ canvas }) => expectRows(canvas),
});
