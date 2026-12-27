import { expect, fn, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { DateRangeInput } from "./DateRangeInput";

const meta = preview.meta({
  component: DateRangeInput,
  args: { "aria-label": "Report period", className: "w-96", onValueChange: fn() },
  decorators: [(Story) => <div className="min-h-96"><Story /></div>],
});

const grid = () => document.querySelector('[role="grid"]');
const days = () => [...document.querySelectorAll<HTMLElement>('[role="grid"] button')];
const pick = (text: string, nth = 0) => days().filter((b) => b.textContent === text && !b.closest('[data-outside="true"]'))[nth];

// both ends can be typed; the calendar opens on focus of either input
export const TypeBoth = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const from = canvas.getByRole("textbox", { name: "Report period start" });
    const to = canvas.getByRole("textbox", { name: "Report period end" });
    await userEvent.click(from);
    await waitFor(() => expect(grid()).not.toBeNull());
    await userEvent.type(from, "2026/12/01");
    await userEvent.tab();
    await userEvent.type(to, "2026/12/15");
    await userEvent.keyboard("{Enter}");
    await expect(args.onValueChange).toHaveBeenLastCalledWith({ from: new Date(2026, 11, 1), to: new Date(2026, 11, 15) });
    await waitFor(() => expect(grid()).toBeNull());
  },
});

// two months side by side; the second click sets the end and closes
export const PickRange = meta.story({
  args: { defaultValue: { from: new Date(2026, 11, 1) } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("textbox", { name: "Report period start" }));
    await waitFor(() => expect(grid()).not.toBeNull());
    await expect(document.querySelectorAll('[role="grid"]').length).toBe(2);
    await userEvent.click(pick("10"));
    await waitFor(() => expect(canvas.getByRole("textbox", { name: "Report period end" })).toHaveValue("2026/12/10"));
    await waitFor(() => expect(grid()).toBeNull());
  },
});

// the first click only sets the start; the calendar stays open for the end
export const FirstClickSetsStart = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("textbox", { name: "Report period start" }));
    await waitFor(() => expect(grid()).not.toBeNull());
    await userEvent.click(pick("8"));
    await waitFor(() => expect((canvas.getByRole("textbox", { name: "Report period start" }) as HTMLInputElement).value).toMatch(/\/08$/)); // whichever month is showing
    await expect(canvas.getByRole("textbox", { name: "Report period end" })).toHaveValue("");
    await expect(grid()).not.toBeNull();
    await userEvent.click(pick("15"));
    await waitFor(() => expect((canvas.getByRole("textbox", { name: "Report period end" }) as HTMLInputElement).value).toMatch(/\/15$/));
    await waitFor(() => expect(grid()).toBeNull());
  },
});

export const EndBeforeStart = meta.story({
  args: { defaultValue: { from: new Date(2026, 11, 10) } },
  play: async ({ canvas, userEvent }) => {
    const to = canvas.getByRole("textbox", { name: "Report period end" });
    await userEvent.type(to, "2026/12/01");
    await userEvent.tab();
    await expect(to).toHaveAttribute("aria-invalid", "true");
    await expect(to).toHaveValue("2026/12/01"); // kept
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("textbox", { name: "Report period start" })).toBeDisabled();
    await expect(canvas.getByRole("textbox", { name: "Report period end" })).toBeDisabled();
  },
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-col gap-3">
      {(["sm", "md", "lg", "xl"] as const).map((s) => (
        <DateRangeInput key={s} size={s} className="w-96" aria-label={"Period " + s} />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    await expect([...canvasElement.querySelectorAll<HTMLElement>('[data-slot="input-group"]')].map((e) => e.offsetHeight)).toEqual([32, 40, 48, 56]);
  },
});

export const Dark = meta.story({ globals: { theme: "dark" }, args: { defaultValue: { from: new Date(2026, 11, 8), to: new Date(2026, 11, 12) } } });
