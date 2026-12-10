import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { ColorTokens } from "./ColorTokens";

const meta = preview.meta({
  component: ColorTokens,
  parameters: { layout: "fullscreen" },
});

export const Light = meta.story({
  globals: { theme: "light" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("bg-canvas")).toBeVisible();
    await expect(canvas.getByText("Status pills")).toBeVisible();
    await expect(canvas.getByText("error")).toBeVisible();
  },
});

export const Dark = meta.story({
  globals: { theme: "dark" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("bg-canvas")).toBeVisible();
    await expect(document.documentElement).toHaveClass("dark");
  },
});
