import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { ScrollArea } from "./ScrollArea";

const rows = Array.from({ length: 30 }, (_, i) => "Row " + (i + 1));

const meta = preview.meta({
  component: ScrollArea,
  render: (args) => (
    <ScrollArea className="h-48 w-64 rounded-lg bg-bg-surface" {...args}>
      <ul className="p-4 text-body2">
        {rows.map((r) => (
          <li key={r} className="py-1">{r}</li>
        ))}
      </ul>
    </ScrollArea>
  ),
});

const viewport = (el: HTMLElement) => el.querySelector<HTMLElement>('[data-slot="scroll-area-viewport"]')!;
const hasMask = (el: HTMLElement) => {
  const cs = getComputedStyle(el);
  return (cs.maskImage || cs.webkitMaskImage || "none") !== "none";
};

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    await expect(hasMask(viewport(canvasElement))).toBe(false);
  },
});

export const Fade = meta.story({
  args: { variant: "fade" },
  play: async ({ canvasElement }) => {
    const vp = viewport(canvasElement);
    await expect(hasMask(vp)).toBe(true);
    // at the top there is nothing above to fade, so the mask is open at the start and closes at the end
    await waitFor(() => expect(vp.hasAttribute("data-overflow-y-end")).toBe(true));
    await expect(vp.hasAttribute("data-overflow-y-start")).toBe(false);
  },
});

// once scrolled to the end, the overflow flag below goes away: the fade has nothing left to hide
export const FadeAtEnd = meta.story({
  args: { variant: "fade" },
  play: async ({ canvasElement }) => {
    const vp = viewport(canvasElement);
    vp.scrollTop = vp.scrollHeight;
    await waitFor(() => expect(vp.hasAttribute("data-overflow-y-end")).toBe(false));
    await expect(vp.hasAttribute("data-overflow-y-start")).toBe(true);
  },
});

export const FadeHorizontal = meta.story({
  args: { variant: "fade", orientation: "horizontal" },
  render: (args) => (
    <ScrollArea className="w-80 rounded-lg bg-bg-surface" {...args}>
      <div className="flex w-max gap-2 p-4 pb-5 text-body2">
        {rows.map((r) => (
          <span key={r} className="rounded-md bg-bg-subtle px-3 py-1.5">{r}</span>
        ))}
      </div>
    </ScrollArea>
  ),
  play: async ({ canvasElement }) => {
    await expect(hasMask(viewport(canvasElement))).toBe(true);
  },
});

export const Dark = meta.story({ globals: { theme: "dark" }, args: { variant: "fade" } });
