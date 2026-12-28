import { expect, fn, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { WeekInput } from "./WeekInput";

const meta = preview.meta({
  component: WeekInput,
  args: { "aria-label": "Week", className: "w-80", onValueChange: fn() },
  decorators: [(Story) => <div className="min-h-96"><Story /></div>],
});

const grid = () => document.querySelector('[role="grid"]');

// clicking any day selects its whole week (Monday to Sunday by default)
export const PickWeek = meta.story({
  args: { defaultValue: { from: new Date(2026, 11, 21), to: new Date(2026, 11, 27) } },
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("textbox", { name: "Week" });
    await expect(input).toHaveValue("2026/12/21 – 2026/12/27");
    await userEvent.click(input);
    await waitFor(() => expect(grid()).not.toBeNull());
    // 9 December is a Wednesday: its week is 7 to 13 December
    const nine = [...grid()!.querySelectorAll<HTMLElement>("button")].find((b) => b.textContent === "9")!;
    await userEvent.click(nine);
    await waitFor(() => expect(input).toHaveValue("2026/12/07 – 2026/12/13"));
    const last = (args.onValueChange as ReturnType<typeof fn>).mock.lastCall![0] as { from: Date; to: Date };
    await expect([last.from.toDateString(), last.to.toDateString()]).toEqual([new Date(2026, 11, 7).toDateString(), new Date(2026, 11, 13).toDateString()]);
    await waitFor(() => expect(grid()).toBeNull());
  },
});

// a typed date snaps to its week
export const TypeADate = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Week" });
    await userEvent.type(input, "2026/12/24");
    await userEvent.tab();
    await expect(input).toHaveValue("2026/12/21 – 2026/12/27");
  },
});

export const SundayStart = meta.story({
  args: { weekStartsOn: 0 },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Week" });
    await userEvent.type(input, "2026/12/24");
    await userEvent.tab();
    await expect(input).toHaveValue("2026/12/20 – 2026/12/26");
  },
});

export const InvalidText = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const input = canvas.getByRole("textbox", { name: "Week" });
    await userEvent.type(input, "next week");
    await userEvent.tab();
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(args.onValueChange).not.toHaveBeenCalled();
  },
});

export const Dark = meta.story({ globals: { theme: "dark" }, args: { defaultValue: { from: new Date(2026, 11, 21), to: new Date(2026, 11, 27) } } });

const cellOf = (label: string) => [...grid()!.querySelectorAll<HTMLElement>("button")].find((b) => b.textContent === label)!.closest("td")!;
const bg = (el: Element) => getComputedStyle(el).backgroundColor;

// the selected week is primary on all seven days, with no grey middle
export const SelectedWeekAllPrimary = meta.story({
  args: { defaultValue: { from: new Date(2026, 11, 21), to: new Date(2026, 11, 27) } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("textbox", { name: "Week" }));
    await waitFor(() => expect(grid()).not.toBeNull());
    const days = ["21", "22", "23", "24", "25", "26", "27"].map(cellOf);
    const colours = new Set(days.map(bg));
    await expect(colours.size).toBe(1);
    await expect([...colours][0]).not.toBe("rgba(0, 0, 0, 0)");
    for (const day of days) {
      // the button is either clear or the same primary as the cell, never the grey range middle
      const own = getComputedStyle(day.querySelector("button")!).backgroundColor;
      await expect([bg(day), "rgba(0, 0, 0, 0)"]).toContain(own);
    }
  },
});

// hovering one day previews its whole week
export const HoverPreviewsWholeWeek = meta.story({
  args: { defaultValue: { from: new Date(2026, 11, 21), to: new Date(2026, 11, 27) } },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("textbox", { name: "Week" }));
    await waitFor(() => expect(grid()).not.toBeNull());
    await userEvent.hover(cellOf("10").querySelector("button")!); // Thursday of 7–13 December
    await waitFor(() => {
      const colours = ["7", "8", "9", "10", "11", "12", "13"].map((d) => bg(cellOf(d)));
      expect(new Set(colours).size).toBe(1);
      expect(colours[0]).not.toBe("rgba(0, 0, 0, 0)");
    });
    // days outside that week are not highlighted
    await expect(bg(cellOf("14"))).toBe("rgba(0, 0, 0, 0)");
    await userEvent.unhover(cellOf("10").querySelector("button")!);
    await waitFor(() => expect(bg(cellOf("9"))).toBe("rgba(0, 0, 0, 0)"));
  },
});
