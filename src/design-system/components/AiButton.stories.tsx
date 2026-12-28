import { expect, fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { AiButton } from "./AiButton";

const meta = preview.meta({
  component: AiButton,
  args: { children: "Summarise", onClick: fn() },
});

// Aqua tint, a sparkle, and a click that goes through.
export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Summarise" });
    await expect(button).toHaveAttribute("data-sentiment", "ai");
    await expect(button).toHaveAttribute("data-variant", "light");
    await expect(button.querySelector("svg")).not.toBeNull();
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

// The single AI call to action of a screen.
export const Filled = meta.story({
  args: { variant: "filled", children: "Ask Copilot" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Ask Copilot" })).toHaveAttribute("data-variant", "filled");
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Summarise" })).toBeDisabled();
  },
});

// Label contrast of the ai sentiment, in every state and both themes, is checked by the SentimentButton
// StateContrast stories (the ai row of the matrix).
