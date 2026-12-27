import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { AlertDescription, AlertTitle } from "@/components/ui/alert";
import { DropdownMenu, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { pixel } from "../theme/contrast";
import { Alert } from "./Alert";
import { Button } from "./Button";
import { DropdownMenuContent, DropdownMenuItem } from "./DropdownMenu";
import { SentimentButton } from "./SentimentButton";
import { Surface } from "./Surface";

const meta = preview.meta({
  component: Surface,
  parameters: { layout: "padded" },
});

const css = (el: Element) => getComputedStyle(el);

/** The colour of the first visible shadow layer, ignoring alpha (Tailwind leaves transparent zero-size layers in front). */
function shadowColour(el: Element): [number, number, number] {
  for (const m of css(el).boxShadow.matchAll(/(rgba?\([^)]*\)|color\([^)]*\))/g)) {
    const [r, g, b, a] = pixel(m[1]);
    if (a > 0) return [r, g, b];
  }
  throw new Error("no visible shadow in " + css(el).boxShadow);
}

/** How far the colour leans away from grey, 0–1. */
const chroma = ([r, g, b]: number[]) => (Math.max(r, g, b) - Math.min(r, g, b)) / 255;

const sheet = () => (
  <div className="flex flex-col gap-4 bg-bg-canvas p-6">
    <Surface level="raised" data-testid="card">
      Neutral card
    </Surface>
    {(["info", "success", "warning", "error"] as const).map((s) => (
      <Alert key={s} status={s} data-testid={`alert-${s}`} className="w-80">
        <AlertTitle>{s}</AlertTitle>
        <AlertDescription>Tinted by its own colour.</AlertDescription>
      </Alert>
    ))}
    <div className="flex gap-3">
      <SentimentButton sentiment="info" data-testid="b-info">
        Info
      </SentimentButton>
      <SentimentButton sentiment="success" data-testid="b-success">
        Success
      </SentimentButton>
      <SentimentButton sentiment="critical" data-testid="b-critical">
        Critical
      </SentimentButton>
      <Button data-testid="b-primary">Primary</Button>
    </div>
    <Alert status="info" className="w-80">
      <AlertTitle>Child</AlertTitle>
      <AlertDescription>A card inside does not inherit the tint.</AlertDescription>
      <Surface level="raised" data-testid="child-card" className="mt-2">
        Neutral child
      </Surface>
    </Alert>
  </div>
);

async function expectTinted(canvasElement: HTMLElement) {
  const q = (id: string) => canvasElement.querySelector<HTMLElement>(`[data-testid="${id}"]`)!;
  const neutral = chroma(shadowColour(q("card")));
  // a tinted shadow leans toward its own hue more than the neutral one, and toward the right channel
  const lean = (id: string, channel: 0 | 1 | 2) => {
    const c = shadowColour(q(id));
    const others = [0, 1, 2].filter((i) => i !== channel).map((i) => c[i]);
    return { c, ok: c[channel] >= Math.max(...others) && chroma(c) > neutral };
  };
  const checks: [string, 0 | 1 | 2][] = [
    ["alert-info", 2],
    ["alert-success", 1],
    ["alert-error", 0],
    ["b-info", 2],
    ["b-success", 1],
    ["b-critical", 0],
    ["b-primary", 2],
  ];
  const problems = checks.flatMap(([id, ch]) => (lean(id, ch).ok ? [] : [`${id} ${lean(id, ch).c.join(",")}`]));
  // warning leans red + green (amber) over blue
  const w = shadowColour(q("alert-warning"));
  if (!(w[0] > w[2] && chroma(w) > neutral)) problems.push(`alert-warning ${w.join(",")}`);
  // children do not inherit a parent's tint
  const child = shadowColour(q("child-card"));
  if (Math.abs(chroma(child) - neutral) > 0.02) problems.push(`child-card inherited a tint ${child.join(",")}`);
  if (problems.length) throw new Error("Shadow tint problems → " + problems.join(" | "));
}

export const Tinted = meta.story({
  render: sheet,
  play: async ({ canvasElement }) => expectTinted(canvasElement),
});

export const TintedDark = meta.story({
  globals: { theme: "dark" },
  render: sheet,
  play: async ({ canvasElement }) => expectTinted(canvasElement),
});

// Floating panels use the overlay shadow (a large soft one), not shadcn's shadow-md.
export const MenuOverlay = meta.story({
  render: () => (
    <DropdownMenu defaultOpen>
      <DropdownMenuTrigger render={<Button variant="secondary" />}>Open</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>One</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  play: async () => {
    let el: Element | null = null;
    await waitFor(() => {
      el = document.querySelector('[data-slot="dropdown-menu-content"]');
      expect(el).not.toBeNull();
    });
    await expect(css(el!).boxShadow).toContain("32px");
  },
});
