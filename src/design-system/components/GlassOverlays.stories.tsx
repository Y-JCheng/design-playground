import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Dialog, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { HoverCard } from "@/components/ui/hover-card";
import { Tooltip } from "@/components/ui/tooltip";
import { contrast, over, pixel } from "../theme/contrast";
import { Button } from "./Button";
import { DialogContent } from "./DialogContent";
import { DialogFooter } from "./DialogFooter";
import { HoverCardContent } from "./HoverCardContent";
import { HoverCardTrigger } from "./HoverCardTrigger";
import { NotificationHost, notifications } from "./Notification";
import { TooltipTrigger } from "./TooltipTrigger";
import { TooltipContent } from "./TooltipContent";

const meta = preview.meta({
  component: TooltipContent,
  parameters: { layout: "centered" },
});

const css = (el: Element) => getComputedStyle(el);
const find = async <T extends Element>(sel: string): Promise<T> => {
  let el: T | null = null;
  await waitFor(() => {
    el = document.querySelector<T>(sel);
    expect(el).not.toBeNull();
  });
  return el!;
};

/** Glass = translucent fill, a backdrop blur, and text-primary on top; radius per the rule. */
async function expectGlass(el: Element, radius: number) {
  const fill = pixel(css(el).backgroundColor);
  await expect(fill[3]).toBeGreaterThan(0.8);
  await expect(fill[3]).toBeLessThan(1);
  const filter = css(el).backdropFilter || css(el).getPropertyValue("-webkit-backdrop-filter");
  await expect(filter).toContain("blur");
  await expect(parseFloat(css(el).borderTopLeftRadius)).toBe(radius);
  // text-primary over the worst backdrops (pure white / pure black) stays ≥ 4.5:1
  for (const back of [[255, 255, 255, 1], [0, 0, 0, 1]] as const) {
    const ground = over(fill, [...back]);
    await expect(contrast(ground, pixel(css(el).color))).toBeGreaterThanOrEqual(4.5);
  }
}

export const TooltipGlass = meta.story({
  render: () => (
    <Tooltip defaultOpen>
      <button className="rounded-md border px-3 py-1 text-body2">Hover me</button>
      <TooltipContent>Refreshes every 15 minutes</TooltipContent>
    </Tooltip>
  ),
  play: async () => expectGlass(await find('[data-slot="tooltip-content"]'), 8),
});

export const HoverCardGlass = meta.story({
  render: () => (
    <HoverCard defaultOpen>
      <button className="rounded-md border px-3 py-1 text-body2">@design-system</button>
      <HoverCardContent>Tokens, components and docs.</HoverCardContent>
    </HoverCard>
  ),
  play: async () => expectGlass(await find('[data-slot="hover-card-content"]'), 12),
});

export const DialogGlass = meta.story({
  render: () => (
    <Dialog defaultOpen>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete report?</DialogTitle>
          <DialogDescription>This cannot be undone.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="ghost">Cancel</Button>
          <Button variant="destructive">Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async () => {
    const dialog = await find<HTMLElement>('[data-slot="dialog-content"]');
    await expectGlass(dialog, 16);
    await expect(dialog.querySelector('[aria-label="Close"]')).not.toBeNull();
    // the close button is a real control: it keeps an opaque-enough hit target of 24px
    await expect(dialog.querySelector<HTMLElement>('[aria-label="Close"]')!.offsetHeight).toBe(24);
  },
});

export const NotificationGlass = meta.story({
  render: () => (
    <div>
      <NotificationHost />
      <Button onClick={() => notifications.show({ variant: "success", title: "Saved", message: "Your report was saved." })}>Save</Button>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    const el = await find<HTMLElement>('[data-slot="notification"]');
    await expectGlass(el, 16);
  },
});

// No wait: hovering the trigger shows the tooltip within a frame or two, without a provider.
export const TooltipInstant = meta.story({
  render: () => (
    <Tooltip>
      <TooltipTrigger render={<Button variant="secondary" />}>Hover me</TooltipTrigger>
      <TooltipContent>Refreshes every 15 minutes</TooltipContent>
    </Tooltip>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "Hover me" }));
    const start = performance.now();
    await waitFor(() => expect(document.querySelector('[data-slot="tooltip-content"]')).not.toBeNull(), { timeout: 200, interval: 10 });
    await expect(performance.now() - start).toBeLessThan(200);
    await userEvent.unhover(canvas.getByRole("button", { name: "Hover me" }));
    await waitFor(() => expect(document.querySelector('[data-slot="tooltip-content"]')).toBeNull(), { timeout: 200, interval: 10 });
  },
});

// No wait to open; the card stays open while the pointer crosses onto it.
export const HoverCardInstant = meta.story({
  render: () => (
    <HoverCard>
      <HoverCardTrigger render={<Button variant="link" />}>@design-system</HoverCardTrigger>
      <HoverCardContent>Tokens, components and docs.</HoverCardContent>
    </HoverCard>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole("button", { name: "@design-system" }));
    await waitFor(() => expect(document.querySelector('[data-slot="hover-card-content"]')).not.toBeNull(), { timeout: 200, interval: 10 });
  },
});
