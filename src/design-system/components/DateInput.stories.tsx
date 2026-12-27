import { expect, fn, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { DATE_INPUT_SIZES, DateInput } from "./DateInput";

const meta = preview.meta({
  component: DateInput,
  args: { "aria-label": "Start date", className: "w-64", onValueChange: fn() },
  decorators: [(Story) => <div className="min-h-96"><Story /></div>],
});

const day = (y: number, m: number, d: number) => new Date(y, m - 1, d).toDateString();

const grid = () => document.querySelector('[role="grid"]');

// the calendar opens as soon as the input gets focus, and typing still works while it is open
export const OpensOnFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Start date" });
    await expect(grid()).toBeNull();
    await userEvent.click(input);
    await waitFor(() => expect(grid()).not.toBeNull());
    await expect(input).toHaveFocus(); // focus stays in the field
    await userEvent.type(input, "2026/12/24");
    await expect(input).toHaveValue("2026/12/24");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(grid()).toBeNull());
  },
});

export const KeyboardIntoCalendar = meta.story({
  args: { defaultValue: new Date(2026, 11, 24) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("textbox", { name: "Start date" }));
    await waitFor(() => expect(grid()).not.toBeNull());
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(grid()!.contains(document.activeElement)).toBe(true));
    await userEvent.keyboard("{ArrowRight}{Enter}");
    await waitFor(() => expect(canvas.getByRole("textbox", { name: "Start date" })).toHaveValue("2026/12/25"));
    await waitFor(() => expect(grid()).toBeNull());
    await expect(canvas.getByRole("textbox", { name: "Start date" })).toHaveFocus();
  },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("textbox", { name: "Start date" });
    await userEvent.type(input, "2026/12/24");
    await userEvent.tab();
    await expect(args.onValueChange).toHaveBeenCalledTimes(1);
    await expect(((args.onValueChange as ReturnType<typeof fn>).mock.calls[0][0] as Date).toDateString()).toBe(day(2026, 12, 24));
    await expect(input).not.toHaveAttribute("aria-invalid");
  },
});

export const PickFromCalendar = meta.story({
  args: { defaultValue: new Date(2026, 11, 24) },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("textbox", { name: "Start date" }));
    const g = await waitFor(() => {
      const el = grid();
      expect(el).not.toBeNull();
      return el!;
    });
    // the selected day is marked, and picking another fills the field and closes the calendar
    await expect(g.querySelector('[aria-selected="true"]')).not.toBeNull();
    const target = [...g.querySelectorAll<HTMLElement>("button")].find((b) => b.textContent === "15")!;
    await userEvent.click(target);
    await waitFor(() => expect(canvas.getByRole("textbox", { name: "Start date" })).toHaveValue("2026/12/15"));
    await waitFor(() => expect(grid()).toBeNull());
    await expect(args.onValueChange).toHaveBeenCalled();
  },
});

export const InvalidText = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("textbox", { name: "Start date" });
    await userEvent.type(input, "2026/13/45");
    await userEvent.tab();
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(input).toHaveValue("2026/13/45"); // what was typed is kept
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
});

export const MinMax = meta.story({
  args: { min: new Date(2026, 11, 1), max: new Date(2026, 11, 31) },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("textbox", { name: "Start date" });
    await userEvent.type(input, "2027/01/05");
    await userEvent.tab();
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
});

export const Clear = meta.story({
  args: { defaultValue: new Date(2026, 11, 24) },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("textbox", { name: "Start date" });
    await userEvent.clear(input);
    await userEvent.tab();
    await expect(args.onValueChange).toHaveBeenCalledWith(undefined);
  },
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-col gap-3">
      {DATE_INPUT_SIZES.map((s) => (
        <DateInput key={s} size={s} className="w-64" aria-label={"Date " + s} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const heights = [...canvasElement.querySelectorAll<HTMLElement>('[data-slot="input-group"]')].map((e) => e.offsetHeight);
    await expect(heights).toEqual([32, 40, 48, 56]);
    // the calendar button is one Button size smaller, so it sits inside with 4px around
    const buttons = [...canvasElement.querySelectorAll<HTMLElement>('button[aria-label="Open calendar"]')].map((e) => e.offsetHeight);
    await expect(buttons).toEqual([24, 32, 40, 48]);
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Start date" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Open calendar" })).toBeDisabled();
  },
});

export const Dark = meta.story({ globals: { theme: "dark" }, args: { defaultValue: new Date(2026, 11, 24) } });
