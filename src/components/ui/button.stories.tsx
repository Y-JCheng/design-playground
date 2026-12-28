import { PlusIcon } from "lucide-react";
import { fn, expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "./button";

const meta = preview.meta({
  component: Button,
  args: { children: "Button", onClick: fn() },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Button" }));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
});
export const Secondary = meta.story({ args: { variant: "secondary" } });
export const Outline = meta.story({ args: { variant: "outline" } });
export const Ghost = meta.story({ args: { variant: "ghost" } });
export const Destructive = meta.story({ args: { variant: "destructive" } });
export const Link = meta.story({ args: { variant: "link" } });
export const Small = meta.story({ args: { size: "sm" } });
export const Large = meta.story({ args: { size: "lg" } });
export const WithIcon = meta.story({
  args: {
    children: (
      <>
        <PlusIcon data-icon="inline-start" /> New item
      </>
    ),
  },
});
export const IconOnly = meta.story({
  args: {
    size: "icon",
    "aria-label": "Add",
    children: <PlusIcon />,
  },
});
export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button")).toBeDisabled();
  },
});
