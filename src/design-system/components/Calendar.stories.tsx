import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Calendar } from "./Calendar";

const meta = preview.meta({
  component: Calendar,
  args: { mode: "single", defaultMonth: new Date(2026, 11, 1), selected: new Date(2026, 11, 24) } as never,
  decorators: [(Story) => <div className="w-fit rounded-xl bg-bg-surface p-4"><Story /></div>],
});

export const Single = meta.story({
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText("December 2026")).toBeVisible();
    const selected = canvasElement.querySelector<HTMLElement>('[aria-selected="true"] button, button[aria-selected="true"]')!;
    await expect(selected.textContent).toBe("24");
    // 40px day cells
    await expect(selected.offsetHeight).toBe(40);
  },
});

// arrow keys move focus (not only a highlight) day by day, week by week
export const KeyboardNavigation = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /December 10, 2026/ }));
    await userEvent.keyboard("{ArrowRight}");
    await expect(document.activeElement?.textContent).toBe("11");
    await userEvent.keyboard("{ArrowDown}");
    await expect(document.activeElement?.textContent).toBe("18");
  },
});

export const Range = meta.story({
  args: { mode: "range", selected: { from: new Date(2026, 11, 8), to: new Date(2026, 11, 12) } as never },
});

export const DisabledDays = meta.story({
  args: { disabled: { before: new Date(2026, 11, 10) } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: /December 5, 2026/ })).toBeDisabled();
  },
});

export const Dark = meta.story({ globals: { theme: "dark" } });
