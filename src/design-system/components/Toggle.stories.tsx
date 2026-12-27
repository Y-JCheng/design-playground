import { expect, fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Button } from "./Button";
import { Toggle, ToggleGroup, ToggleGroupItem } from "./Toggle";

const meta = preview.meta({
  component: ToggleGroup,
  args: { "aria-label": "Range", defaultValue: ["day"] },
  render: (args) => (
    <ToggleGroup {...args}>
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  ),
});

const pressed = (c: HTMLElement) => [...c.querySelectorAll("button")].filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => b.textContent);

// single select works like a RadioGroup: one is always on, and the pressed one cannot be turned off
export const AlwaysOne = meta.story({
  args: { onValueChange: fn() },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Day" }));
    await expect(pressed(canvasElement)).toEqual(["Day"]);
    await expect(args.onValueChange).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", { name: "Week" }));
    await expect(pressed(canvasElement)).toEqual(["Week"]);
    await expect(args.onValueChange).toHaveBeenCalledOnce();
    // keyboard too
    canvas.getByRole("button", { name: "Week" }).focus();
    await userEvent.keyboard(" ");
    await expect(pressed(canvasElement)).toEqual(["Week"]);
    await userEvent.keyboard("{Enter}");
    await expect(pressed(canvasElement)).toEqual(["Week"]);
  },
});

// controlled: the parent's value wins and the pressed item still cannot be turned off
export const AlwaysOneControlled = meta.story({
  args: { defaultValue: undefined, value: ["month"] },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Month" }));
    await expect(pressed(canvasElement)).toEqual(["Month"]);
  },
});

// a `multiple` group is independent toggles: any number on, including none
export const MultipleMayBeEmpty = meta.story({
  args: { multiple: true, defaultValue: ["day"] },
  play: async ({ canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Week" }));
    await expect(pressed(canvasElement)).toEqual(["Day", "Week"]);
    await userEvent.click(canvas.getByRole("button", { name: "Day" }));
    await userEvent.click(canvas.getByRole("button", { name: "Week" }));
    await expect(pressed(canvasElement)).toEqual([]);
  },
});

// a pressed toggle is the primary button: same fill, same label colour
const colours = async (canvasElement: HTMLElement) => {
  const on = canvasElement.querySelector<HTMLElement>('[aria-pressed="true"]')!;
  const primary = canvasElement.querySelector<HTMLElement>('[data-slot="button"]')!;
  const a = getComputedStyle(on);
  const b = getComputedStyle(primary);
  await expect(a.backgroundColor).toBe(b.backgroundColor);
  await expect(a.color).toBe(b.color);
};
const PrimaryRender = () => (
  <div className="flex items-center gap-4">
    <ToggleGroup aria-label="Range" defaultValue={["day"]}>
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
    </ToggleGroup>
    <Toggle aria-label="Bold" defaultPressed>
      B
    </Toggle>
    <Button>Primary</Button>
  </div>
);
export const MatchesPrimaryButton = meta.story({ render: () => <PrimaryRender />, play: ({ canvasElement }) => colours(canvasElement) });
export const MatchesPrimaryButtonDark = MatchesPrimaryButton.extend({ globals: { theme: "dark" } });
