import { SearchXIcon } from "lucide-react";
import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "./Button";
import { EmptyState } from "./EmptyState";

const meta = preview.meta({
  component: EmptyState,
  decorators: [(Story) => <div className="rounded-xl bg-bg-surface"><Story /></div>],
});

export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Nothing here yet")).toBeVisible();
  },
});

export const NoResults = meta.story({
  args: {
    icon: SearchXIcon,
    title: "No customers match",
    description: "Try a different name, or clear the filters to see everyone.",
    action: <Button variant="secondary">Clear filters</Button>,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Clear filters" })).toBeVisible();
  },
});

export const Dark = meta.story({ globals: { theme: "dark" }, args: NoResults.input.args });
