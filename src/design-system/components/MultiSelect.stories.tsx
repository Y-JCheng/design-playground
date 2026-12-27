import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { MULTI_SELECT_SIZES, MultiSelect } from "./MultiSelect";

const OPTIONS = ["Churn", "Revenue", "Retention", "Activation", "Expansion", "Referral"].map((label) => ({ value: label.toLowerCase(), label }));

const meta = preview.meta({
  component: MultiSelect,
  args: { options: OPTIONS, "aria-label": "Metrics", placeholder: "Pick metrics", onValueChange: fn() },
  parameters: { layout: "padded" },
  decorators: [(Story) => <div className="h-96 w-112"><Story /></div>],
});

const chips = (root: ParentNode) => [...root.querySelectorAll('[data-slot="combobox-chip"]')].map((c) => c.textContent);
const height = (el: Element) => el.getBoundingClientRect().height;

// Type to filter, click to toggle: chips appear in the field, the list stays open, remove with the chip's ×.
export const Default = meta.story({
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Metrics" });
    await expect(input).toHaveAttribute("placeholder", "Pick metrics");
    await userEvent.click(input);
    await userEvent.click(await screen.findByRole("option", { name: "Churn" }));
    await userEvent.click(await screen.findByRole("option", { name: "Revenue" }));
    await expect(chips(canvasElement)).toEqual(["Churn", "Revenue"]);
    await expect(args.onValueChange).toHaveBeenLastCalledWith(["churn", "revenue"]);
    // the placeholder gives way once something is selected
    await expect(input).toHaveAttribute("placeholder", "");
    await userEvent.click(canvas.getByRole("button", { name: "Remove Churn" }));
    await expect(chips(canvasElement)).toEqual(["Revenue"]);
  },
});

export const Filtering = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("combobox", { name: "Metrics" }), "re");
    await waitFor(() => expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["Revenue", "Retention", "Referral"]));
    await userEvent.clear(canvas.getByRole("combobox", { name: "Metrics" }));
    await userEvent.type(canvas.getByRole("combobox", { name: "Metrics" }), "zzz");
    await expect(await screen.findByText("No match")).toBeVisible();
  },
});

// More than maxVisible (default 2) collapse into one "+N" chip, so the field stays a single line.
export const MaxVisible = meta.story({
  args: { defaultValue: ["churn", "revenue", "retention", "activation"] },
  play: async ({ canvas, canvasElement }) => {
    await expect(chips(canvasElement)).toEqual(["Churn", "Revenue"]);
    const more = canvas.getByText("+2");
    await expect(more).toHaveAttribute("aria-label", "and 2 more: Retention, Activation");
    await expect(more).toHaveAttribute("title", "Retention, Activation");
    await expect(height(canvasElement.querySelector('[data-slot="combobox-chips"]')!)).toBe(40);
  },
});

export const ShowAll = meta.story({
  args: { defaultValue: ["churn", "revenue", "retention"], maxVisible: Infinity },
  play: async ({ canvasElement }) => {
    await expect(chips(canvasElement)).toEqual(["Churn", "Revenue", "Retention"]);
  },
});

// "Select all" is off by default; on, it toggles every option and reads as selected while all are.
export const SelectAll = meta.story({
  args: { selectAll: true },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Metrics" }));
    await userEvent.click(await screen.findByRole("option", { name: "Select all" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(OPTIONS.map((o) => o.value));
    await expect(screen.getByRole("option", { name: "Select all" })).toHaveAttribute("aria-selected", "true");
    // removing one chip leaves the rest selected and un-ticks "Select all"
    await userEvent.click(canvas.getByRole("button", { name: "Remove Churn" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith(OPTIONS.slice(1).map((o) => o.value));
    await waitFor(() => expect(screen.getByRole("option", { name: "Select all" })).toHaveAttribute("aria-selected", "false"));
    // all again, then once more to clear
    await userEvent.click(screen.getByRole("option", { name: "Select all" }));
    await userEvent.click(screen.getByRole("option", { name: "Select all" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith([]);
    await expect(chips(canvasElement)).toEqual([]);
  },
});

export const NoSelectAllByDefault = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Metrics" }));
    await screen.findByRole("option", { name: "Churn" });
    await expect(screen.queryByRole("option", { name: "Select all" })).toBeNull();
  },
});

export const Clearable = meta.story({
  args: { defaultValue: ["churn", "revenue"] },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Clear all" }));
    await expect(args.onValueChange).toHaveBeenLastCalledWith([]);
    await expect(chips(canvasElement)).toEqual([]);
    await expect(canvas.queryByRole("button", { name: "Clear all" })).toBeNull();
  },
});

// Every size keeps its height with chips in it, and the remove button of a chip is a ≥24px target.
export const Sizes = meta.story({
  render: (args) => (
    <div className="grid w-112 gap-3">
      {MULTI_SELECT_SIZES.map((s) => (
        <MultiSelect key={s} {...args} size={s} aria-label={`Size ${s}`} defaultValue={["churn", "revenue", "retention"]} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const heights = { sm: 32, md: 40, lg: 48, xl: 56 };
    for (const s of MULTI_SELECT_SIZES) {
      const field = canvas.getByRole("combobox", { name: `Size ${s}` }).closest('[data-slot="combobox-chips"]')!;
      await expect(height(field)).toBe(heights[s]);
      const remove = field.querySelector('[aria-label^="Remove"]')!.getBoundingClientRect();
      await expect(Math.min(remove.width, remove.height)).toBeGreaterThanOrEqual(24);
    }
  },
});

export const Invalid = meta.story({
  args: { "aria-invalid": true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Metrics" })).toHaveAttribute("aria-invalid", "true");
  },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: ["churn"] },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Metrics" })).toBeDisabled();
  },
});
