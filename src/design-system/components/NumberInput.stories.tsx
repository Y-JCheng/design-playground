import { expect, fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { NUMBER_INPUT_SIZES, NumberInput } from "./NumberInput";

const meta = preview.meta({
  component: NumberInput,
  args: { "aria-label": "Seats", className: "w-48", defaultValue: 3, min: 0, max: 5, onValueChange: fn() },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("textbox", { name: "Seats" });
    await userEvent.click(canvas.getByRole("button", { name: "Increase" }));
    await expect(input).toHaveValue("4");
    await userEvent.click(canvas.getByRole("button", { name: "Decrease" }));
    await userEvent.click(canvas.getByRole("button", { name: "Decrease" }));
    await expect(input).toHaveValue("2");
    await expect(args.onValueChange).toHaveBeenCalled();
  },
});

export const ArrowKeys = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Seats" });
    await userEvent.click(input);
    await userEvent.keyboard("{ArrowUp}");
    await expect(input).toHaveValue("4");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    await expect(input).toHaveValue("2");
  },
});

// the buttons stop at min and max, and typed values are clamped when you leave the field
export const Clamps = meta.story({
  args: { defaultValue: 5 },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Seats" });
    await expect(canvas.getByRole("button", { name: "Increase" })).toBeDisabled();
    await userEvent.clear(input);
    await userEvent.type(input, "99");
    await userEvent.tab();
    await expect(input).toHaveValue("5");
  },
});

// at min / max one stepper is disabled; that must not dim the field or its number (it is not a disabled field)
export const LimitDoesNotDim = meta.story({
  args: { defaultValue: 5 },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Seats" });
    await expect(canvas.getByRole("button", { name: "Increase" })).toBeDisabled();
    const group = input.closest("[data-slot=input-group]") as HTMLElement;
    await expect(getComputedStyle(group).opacity).toBe("1");
  },
});

export const Currency = meta.story({
  args: { defaultValue: 1200, min: undefined, max: undefined, step: 100, format: { style: "currency", currency: "USD", maximumFractionDigits: 0 } },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Seats" });
    await expect(input).toHaveValue("$1,200");
    await userEvent.click(canvas.getByRole("button", { name: "Increase" }));
    await expect(input).toHaveValue("$1,300");
  },
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-col gap-3">
      {NUMBER_INPUT_SIZES.map((s) => (
        <NumberInput key={s} size={s} className="w-48" defaultValue={2} aria-label={"Number " + s} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect([...canvasElement.querySelectorAll<HTMLElement>('[data-slot="input-group"]')].map((e) => e.offsetHeight)).toEqual([32, 40, 48, 56]);
    await expect([...canvasElement.querySelectorAll<HTMLElement>('button[aria-label="Increase"]')].map((e) => e.offsetHeight)).toEqual([24, 32, 40, 48]);
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Seats" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Increase" })).toBeDisabled();
    // a really disabled field still dims
    const group = canvas.getByRole("textbox", { name: "Seats" }).closest("[data-slot=input-group]") as HTMLElement;
    await expect(getComputedStyle(group).opacity).toBe("0.5");
  },
});

export const Invalid = meta.story({ args: { "aria-invalid": true } });
export const Dark = meta.story({ globals: { theme: "dark" } });
