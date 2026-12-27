import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { SpacingScale } from "./SpacingScale";

const meta = preview.meta({
  component: SpacingScale,
  parameters: { layout: "fullscreen" },
});

export const Default = meta.story({
  play: async ({ canvasElement }) => {
    const bars = [...canvasElement.querySelectorAll<HTMLElement>("[data-step]")];
    await expect(bars).toHaveLength(12);
    await expect(canvasElement.querySelectorAll("[data-tier]")).toHaveLength(4);
    // Tailwind's scale is fixed: every bar is exactly its px value at any width.
    for (const bar of bars) {
      await expect(Math.round(bar.getBoundingClientRect().width)).toBe(Number(bar.dataset.px));
    }
  },
});

export const Dark = meta.story({ globals: { theme: "dark" } });
