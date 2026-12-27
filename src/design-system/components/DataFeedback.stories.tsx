import { expect, screen, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Drawer, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { ProgressLabel, ProgressValue } from "@/components/ui/progress";
import { contrast, over, pixel } from "../theme/contrast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./Accordion";
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "./Avatar";
import { Button } from "./Button";
import { DrawerContent } from "./DrawerContent";
import { Progress } from "./Progress";
import { Skeleton } from "./Skeleton";

const meta = preview.meta({ component: Progress, parameters: { layout: "padded" } });

const css = (el: Element) => getComputedStyle(el);
const surfaceOf = (root: HTMLElement) => pixel(css(root.querySelector(".bg-bg-surface")!).backgroundColor);

// ---------------------------------------------------------------- progress

const progress = () => (
  <div className="grid w-80 gap-4 bg-bg-surface p-4">
    {(["sm", "md", "lg"] as const).map((s) => (
      <Progress key={s} size={s} value={60} data-testid={`size-${s}`} aria-label={s} />
    ))}
    {(["info", "success", "warning", "error"] as const).map((st) => (
      <Progress key={st} status={st} value={70} data-testid={`status-${st}`} aria-label={st} />
    ))}
    <Progress value={40}>
      <ProgressLabel>Uploading</ProgressLabel>
      <ProgressValue />
    </Progress>
  </div>
);

async function expectProgress(root: HTMLElement) {
  const problems: string[] = [];
  for (const [s, h] of Object.entries({ sm: 6, md: 8, lg: 12 })) {
    const track = root.querySelector<HTMLElement>(`[data-testid="size-${s}"] [data-slot=progress-track]`)!;
    if (track.offsetHeight !== h) problems.push(`${s} track ${track.offsetHeight}`);
  }
  const surface = surfaceOf(root);
  for (const st of ["info", "success", "warning", "error"]) {
    const el = root.querySelector(`[data-testid="status-${st}"]`)!;
    const track = over(pixel(css(el.querySelector("[data-slot=progress-track]")!).backgroundColor), surface);
    const bar = pixel(css(el.querySelector("[data-slot=progress-indicator]")!).backgroundColor);
    if (bar[3] !== 1) problems.push(`${st} bar not opaque`);
    const c = contrast(bar, track);
    if (c < 3) problems.push(`${st} bar/track ${c.toFixed(2)}`); // WCAG 1.4.11
  }
  const bars = ["info", "error"].map((st) => css(root.querySelector(`[data-testid="status-${st}"] [data-slot=progress-indicator]`)!).backgroundColor);
  if (bars[0] === bars[1]) problems.push("statuses share a colour");
  if (problems.length) throw new Error("Progress problems → " + problems.join(", "));
}

export const ProgressBars = meta.story({ render: progress, play: async ({ canvasElement }) => expectProgress(canvasElement) });
export const ProgressBarsDark = meta.story({
  globals: { theme: "dark" },
  render: progress,
  play: async ({ canvasElement }) => expectProgress(canvasElement),
});

// ---------------------------------------------------------------- skeleton

export const SkeletonShapes = meta.story({
  render: () => (
    <div className="flex items-center gap-4 bg-bg-surface p-4" aria-busy="true">
      <Skeleton shape="circle" className="size-10" data-testid="circle" />
      <Skeleton shape="text" className="h-4 w-48" data-testid="text" />
      <Skeleton className="h-10 w-24" data-testid="block" />
    </div>
  ),
  play: async ({ canvas }) => {
    for (const id of ["circle", "text", "block"]) {
      const el = canvas.getByTestId(id);
      await expect(el).toHaveAttribute("aria-hidden", "true");
      await expect(pixel(css(el).backgroundColor)[3]).toBeGreaterThan(0);
    }
    await expect(parseFloat(css(canvas.getByTestId("circle")).borderTopLeftRadius)).toBeGreaterThan(100);
    await expect(parseFloat(css(canvas.getByTestId("text")).borderTopLeftRadius)).toBe(4);
    await expect(parseFloat(css(canvas.getByTestId("block")).borderTopLeftRadius)).toBe(12);
  },
});

// ---------------------------------------------------------------- avatar

const avatars = () => (
  <div className="grid gap-4 bg-bg-surface p-4">
    <div className="flex items-center gap-3">
      {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
        <Avatar key={s} size={s} data-testid={`avatar-${s}`}>
          <AvatarFallback>YJ</AvatarFallback>
        </Avatar>
      ))}
    </div>
    <div className="flex items-center gap-3">
      {(["online", "busy", "away", "offline"] as const).map((st) => (
        <Avatar key={st} size="lg" aria-label={`YJ, ${st}`}>
          <AvatarFallback>YJ</AvatarFallback>
          <AvatarBadge status={st} data-testid={`dot-${st}`} />
        </Avatar>
      ))}
    </div>
    <AvatarGroup size="md">
      <Avatar size="md">
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>
      <AvatarGroupCount data-testid="count">+5</AvatarGroupCount>
    </AvatarGroup>
  </div>
);

async function expectAvatars(root: HTMLElement) {
  const problems: string[] = [];
  const surface = surfaceOf(root);
  for (const [s, h] of Object.entries({ xs: 24, sm: 32, md: 40, lg: 48, xl: 56 })) {
    const a = root.querySelector<HTMLElement>(`[data-testid="avatar-${s}"]`)!;
    if (a.offsetWidth !== h || a.offsetHeight !== h) problems.push(`${s} ${a.offsetWidth}×${a.offsetHeight}`);
    const f = a.querySelector("[data-slot=avatar-fallback]")!;
    const bg = over(pixel(css(f).backgroundColor), surface);
    const c = contrast(bg, over(pixel(css(f).color), bg));
    if (c < 4.5) problems.push(`${s} initials ${c.toFixed(2)}`);
  }
  const colours = ["online", "busy", "away", "offline"].map((st) => css(root.querySelector(`[data-testid="dot-${st}"]`)!).backgroundColor);
  if (new Set(colours).size !== 4) problems.push("presence dots share a colour");
  const dots = ["online"].map((st) => root.querySelector<HTMLElement>(`[data-testid="dot-${st}"]`)!.offsetWidth);
  if (dots[0] !== 14) problems.push(`lg dot ${dots[0]}`);
  const count = root.querySelector<HTMLElement>('[data-testid="count"]')!;
  if (count.offsetWidth !== 40) problems.push(`count ${count.offsetWidth}`);
  if (problems.length) throw new Error("Avatar problems → " + problems.join(", "));
}

export const AvatarSizes = meta.story({ render: avatars, play: async ({ canvasElement }) => expectAvatars(canvasElement) });
export const AvatarSizesDark = meta.story({
  globals: { theme: "dark" },
  render: avatars,
  play: async ({ canvasElement }) => expectAvatars(canvasElement),
});

// ---------------------------------------------------------------- accordion

function AccordionDemo({ variant }: { variant: "default" | "separated" }) {
  return (
  <div className={variant === "separated" ? "w-96 bg-bg-canvas p-4" : "w-96 bg-bg-surface p-4"}>
    <Accordion variant={variant}>
      <AccordionItem value="a">
        <AccordionTrigger>What is a semantic token?</AccordionTrigger>
        <AccordionContent>A named role that maps to a primitive colour.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Why two themes?</AccordionTrigger>
        <AccordionContent>Light and dark share the same token names.</AccordionContent>
      </AccordionItem>
    </Accordion>
  </div>
);
}

type Canvas = { getByRole: (r: string, o: object) => HTMLElement };
type User = { click: (e: Element) => Promise<void>; tab: () => Promise<void> };

async function expectAccordion(variant: "default" | "separated", canvasElement: HTMLElement, canvas: Canvas, userEvent: User) {
  const root = canvasElement.firstElementChild as HTMLElement;
  const page = pixel(css(root).backgroundColor);
  const trigger = canvas.getByRole("button", { name: "What is a semantic token?" });
  const item = trigger.closest("[data-slot=accordion-item]") as HTMLElement;
  const itemBg = over(pixel(css(item).backgroundColor), page);
  await expect(css(item).borderBottomWidth).toBe("0px");
  await expect(css(trigger).textDecorationLine).toBe("none");
  if (variant === "default") {
    // minimal anchor: 24px row, link colour ≥4.5:1, chevron on the left of the label, no fill
    await expect(trigger.offsetHeight).toBe(24);
    await expect(pixel(css(item).backgroundColor)[3]).toBe(0);
    const icon = trigger.querySelector("[data-slot=accordion-trigger-icon]")!.getBoundingClientRect();
    const label = trigger.getBoundingClientRect();
    await expect(icon.left).toBeLessThanOrEqual(label.left + 1);
  } else {
    // card: opaque surface fill, 16px radius, 48px row
    await expect(trigger.offsetHeight).toBeGreaterThanOrEqual(48);
    await expect(pixel(css(item).backgroundColor)[3]).toBe(1);
    await expect(parseFloat(css(item).borderTopLeftRadius)).toBe(16);
  }
  const c = contrast(itemBg, over(pixel(css(trigger).color), itemBg));
  await expect(c).toBeGreaterThanOrEqual(4.5);
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await userEvent.click(trigger);
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  const panel = await waitFor(() => {
    const p = canvasElement.querySelector<HTMLElement>("[data-slot=accordion-content]")!;
    if (!p || p.offsetHeight === 0) throw new Error("panel closed");
    return p;
  });
  const bc = contrast(itemBg, over(pixel(css(panel.firstElementChild!).color), itemBg));
  await expect(bc).toBeGreaterThanOrEqual(4.5);
}

export const AccordionRows = meta.story({
  render: () => <AccordionDemo variant="default" />,
  play: async ({ canvas, canvasElement, userEvent }) => expectAccordion("default", canvasElement, canvas, userEvent),
});
export const AccordionRowsDark = meta.story({
  globals: { theme: "dark" },
  render: () => <AccordionDemo variant="default" />,
  play: async ({ canvas, canvasElement, userEvent }) => expectAccordion("default", canvasElement, canvas, userEvent),
});
export const AccordionSeparated = meta.story({
  render: () => <AccordionDemo variant="separated" />,
  play: async ({ canvas, canvasElement, userEvent }) => expectAccordion("separated", canvasElement, canvas, userEvent),
});
export const AccordionSeparatedDark = meta.story({
  globals: { theme: "dark" },
  render: () => <AccordionDemo variant="separated" />,
  play: async ({ canvas, canvasElement, userEvent }) => expectAccordion("separated", canvasElement, canvas, userEvent),
});

// ---------------------------------------------------------------- drawer

export const DrawerSurface = meta.story({
  render: () => (
    <Drawer>
      <DrawerTrigger render={<Button variant="secondary" className="w-fit" />}>Open drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Narrow the table.</DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open drawer" }));
    const popup = await waitFor(() => {
      const p = document.querySelector<HTMLElement>("[data-slot=drawer-popup]");
      if (!p) throw new Error("no drawer");
      return p;
    });
    await waitFor(() => expect(screen.getByText("Filters")).toBeVisible());
    const style = css(popup);
    // no border, opaque surface fill, elevated by the overlay shadow
    await expect(parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth)).toBe(0);
    await expect(pixel(style.backgroundColor)[3]).toBe(1);
    await expect(style.boxShadow).not.toBe("none");
    await expect(style.backdropFilter === "none" || style.backdropFilter === "").toBe(true); // not glass
    await expect(parseFloat(style.borderTopLeftRadius)).toBe(16); // bottom drawer: free corners are the container radius
  },
});

// the separated trigger uses the Button state layer: hover and pressed mix the foreground into the card fill
async function expectStates(canvasElement: HTMLElement) {
  const trigger = canvasElement.querySelector<HTMLElement>("[data-slot=accordion-trigger]")!;
  trigger.style.transition = "none";
  const page = pixel(css(canvasElement.firstElementChild!).backgroundColor);
  const fill = () => over(pixel(css(trigger).backgroundColor), page);
  const rest = fill();
  trigger.setAttribute("data-state", "hover");
  const hover = fill();
  trigger.setAttribute("data-state", "pressed");
  const pressed = fill();
  const lum = (c: number[]) => c[0] + c[1] + c[2];
  const dir = lum(rest) > 384 ? -1 : 1; // light theme gets darker, dark theme lighter
  await expect((lum(hover) - lum(rest)) * dir).toBeGreaterThan(0);
  await expect((lum(pressed) - lum(hover)) * dir).toBeGreaterThan(0);
  for (const c of [rest, hover, pressed]) await expect(contrast(c, over(pixel(css(trigger).color), c))).toBeGreaterThanOrEqual(4.5);
}

export const AccordionSeparatedStates = meta.story({
  render: () => <AccordionDemo variant="separated" />,
  play: async ({ canvasElement }) => expectStates(canvasElement),
});
export const AccordionSeparatedStatesDark = meta.story({
  globals: { theme: "dark" },
  render: () => <AccordionDemo variant="separated" />,
  play: async ({ canvasElement }) => expectStates(canvasElement),
});
