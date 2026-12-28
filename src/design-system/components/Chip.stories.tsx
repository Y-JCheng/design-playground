import { StarIcon } from "lucide-react";
import { expect, fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { CHIP_COLORS, CHIP_SIZES, CHIP_SIZE_SPECS, Chip, ChipGroup } from "./Chip";

const meta = preview.meta({ component: Chip, args: { children: "Billing" } });

export const Static = meta.story({
  render: () => (
    <ChipGroup>
      {CHIP_COLORS.map((c) => (
        <Chip key={c} color={c}>
          {c}
        </Chip>
      ))}
    </ChipGroup>
  ),
  play: async ({ canvasElement }) => {
    // a plain chip is not interactive
    await expect(canvasElement.querySelectorAll("button").length).toBe(0);
  },
});

export const Removable = meta.story({
  args: { onRemove: fn() },
  play: async ({ canvas, userEvent, args }) => {
    const remove = canvas.getByRole("button", { name: "Remove Billing" });
    // the × is the full height of the chip: a 32×32 target at md
    await expect(remove.offsetWidth).toBe(32);
    await expect(remove.offsetHeight).toBe(32);
    await userEvent.click(remove);
    await expect(args.onRemove).toHaveBeenCalled();
  },
});

export const Selectable = meta.story({
  args: { icon: StarIcon, selected: false, onSelectedChange: fn() },
  play: async ({ canvas, userEvent, args }) => {
    const chip = canvas.getByRole("button", { name: "Billing" });
    await expect(chip).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(chip);
    await expect(args.onSelectedChange).toHaveBeenCalledWith(true);
  },
});

export const SelectedOn = meta.story({
  args: { selected: true, onSelectedChange: fn() },
  play: async ({ canvas, args, userEvent }) => {
    const chip = canvas.getByRole("button", { name: "Billing" });
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(chip);
    await expect(args.onSelectedChange).toHaveBeenCalledWith(false);
  },
});

// a chip that is both a toggle and removable has two separate buttons
export const SelectableAndRemovable = meta.story({
  args: { selected: true, onSelectedChange: fn(), onRemove: fn() },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Remove Billing" }));
    await expect(args.onRemove).toHaveBeenCalled();
    await expect(args.onSelectedChange).not.toHaveBeenCalled();
  },
});

export const Sizes = meta.story({
  render: () => (
    <ChipGroup>
      {CHIP_SIZES.map((s) => (
        <Chip key={s} size={s} onRemove={() => {}}>
          {s}
        </Chip>
      ))}
    </ChipGroup>
  ),
  play: async ({ canvasElement }) => {
    const chips = [...canvasElement.querySelectorAll<HTMLElement>('[data-slot="chip"]')];
    await expect(chips.map((c) => c.offsetHeight)).toEqual(CHIP_SIZES.map((s) => CHIP_SIZE_SPECS[s].height));
    // every × is at least the 24px AA target size
    for (const b of canvasElement.querySelectorAll<HTMLElement>('button[aria-label^="Remove"]')) await expect(b.offsetWidth).toBeGreaterThanOrEqual(24);
  },
});

export const Disabled = meta.story({
  args: { disabled: true, onRemove: fn() },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Remove Billing" })).toBeDisabled();
  },
});

export const Dark = meta.story({
  globals: { theme: "dark" },
  render: () => (
    <ChipGroup>
      <Chip color="info">Info</Chip>
      <Chip onRemove={() => {}}>Removable</Chip>
      <Chip selected onSelectedChange={() => {}}>Selected</Chip>
      <Chip selected={false} onSelectedChange={() => {}}>Off</Chip>
    </ChipGroup>
  ),
});
