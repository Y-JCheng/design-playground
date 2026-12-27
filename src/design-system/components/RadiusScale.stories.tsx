import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { RadiusScale } from "./RadiusScale";

const meta = preview.meta({
  component: RadiusScale,
  parameters: { layout: "fullscreen" },
});

const radius = (el: Element) => parseFloat(getComputedStyle(el).borderTopLeftRadius);

export const Default = meta.story({
  play: async ({ canvas, canvasElement }) => {
    // the scale steps are the documented px values
    for (const el of canvasElement.querySelectorAll<HTMLElement>("[data-radius]")) {
      if (el.dataset.px) await expect(radius(el)).toBe(Number(el.dataset.px));
    }
    // control radius follows height: xs 8 · sm/md 12 · lg/xl 16
    const expected = { xs: 8, sm: 12, md: 12, lg: 16, xl: 16 };
    for (const [size, px] of Object.entries(expected)) {
      await expect(radius(canvasElement.querySelector(`[data-control="${size}"]`)!)).toBe(px);
    }
    // an input and a button of the same height share a radius
    const input = canvas.getByRole("textbox", { name: "Search orders" });
    const button = canvas.getByRole("button", { name: "Search" });
    await expect(input.getBoundingClientRect().height).toBe(button.getBoundingClientRect().height);
    await expect(radius(input)).toBe(radius(button));
    // small box: 16px checkbox → 4px
    await expect(radius(canvas.getByRole("checkbox", { name: "Include archived" }))).toBe(4);
    // nesting: inner = outer − padding
    const outer = canvasElement.querySelector('[data-demo="nesting"]')!;
    const inner = outer.querySelector("[data-inner]")!;
    await expect(radius(inner)).toBe(radius(outer) - parseFloat(getComputedStyle(outer).paddingTop));
  },
});

export const Dark = meta.story({ globals: { theme: "dark" } });
