import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { TokenRef } from "./TokenRef";

const meta = preview.meta({
  component: TokenRef,
  args: {
    items: [
      { token: "--status-error-bg", utility: "bg-status-error-bg" },
      { token: "--status-error-text", utility: "text-status-error-text" },
      { token: "--radius", utility: "rounded-lg", swatch: false },
    ],
  },
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("--status-error-text")).toBeVisible();
    // the live value is resolved on the client after mount
    await waitFor(() => expect(canvas.getAllByTitle(/^#/).length).toBeGreaterThan(0));
  },
});

export const Dark = meta.story({
  globals: { theme: "dark" },
});
