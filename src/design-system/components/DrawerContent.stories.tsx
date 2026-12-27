import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Drawer, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Button } from "./Button";
import { DrawerContent } from "./DrawerContent";

type Side = "right" | "left" | "up" | "down";

const meta = preview.meta({
  render: ({ side }: { side: Side }) => (
    <Drawer swipeDirection={side}>
      <DrawerTrigger render={<Button variant="secondary" className="w-fit" />}>Open drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Narrow the table by status, owner and date.</DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  ),
  args: { side: "right" as Side },
});

const popup = () => document.querySelector<HTMLElement>('[data-slot="drawer-content"]');

// every drawer has a close button in its upper right corner, whichever edge it opens from, and it closes the drawer
const hasCornerClose = (side: Side) => ({
  args: { side },
  play: async ({ canvas, userEvent }: { canvas: { getByRole: (r: string, o: { name: string }) => HTMLElement }; userEvent: { click: (el: Element) => Promise<void> } }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open drawer" }));
    const close = await waitFor(() => {
      const el = popup()?.querySelector<HTMLElement>('button[aria-label="Close"]');
      expect(el).not.toBeNull();
      return el!;
    });
    // its offsets inside the panel are not affected by the slide-in animation
    const rect = (el: Element) => el.getBoundingClientRect();
    await waitFor(() => {
      const p = rect(popup()!);
      const c = rect(close);
      expect(Math.abs(p.right - c.right - 12)).toBeLessThanOrEqual(2);
      expect(Math.abs(c.top - p.top - 12)).toBeLessThanOrEqual(2);
    });
    // a 32px target, above the 24px AA minimum
    await expect(close.offsetWidth).toBe(32);
    await userEvent.click(close);
    await waitFor(() => expect(popup()).toBeNull());
  },
});

export const CloseRight = meta.story(hasCornerClose("right"));
export const CloseLeft = meta.story(hasCornerClose("left"));
export const CloseTop = meta.story(hasCornerClose("up"));
export const CloseBottom = meta.story(hasCornerClose("down"));
