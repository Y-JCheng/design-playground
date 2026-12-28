import { expect, fn, screen, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Autocomplete } from "./Autocomplete";
import { FIELD_SIZES, FIELD_SIZE_SPECS } from "./field-states";

const TAGS = ["feature", "fix", "docs", "design", "deploy", "data"];

const meta = preview.meta({
  component: Autocomplete,
  args: { options: TAGS, "aria-label": "Tag", placeholder: "e.g. feature", onValueChange: fn() },
  parameters: { layout: "padded" },
  decorators: [(Story) => <div className="h-72 w-72"><Story /></div>],
});

// Typing suggests; picking a suggestion fills the field in.
export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Tag" });
    await userEvent.type(input, "d");
    await waitFor(() => expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["docs", "design", "deploy", "data"]));
    await userEvent.click(screen.getByRole("option", { name: "design" }));
    await expect(input).toHaveValue("design");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("design");
  },
});

// The value is free text: it is not limited to the suggestions.
export const FreeText = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("combobox", { name: "Tag" });
    await userEvent.type(input, "my-own-tag");
    await expect(input).toHaveValue("my-own-tag");
    await expect(args.onValueChange).toHaveBeenLastCalledWith("my-own-tag");
    await expect(await screen.findByText("No suggestions")).toBeVisible();
  },
});

export const Sizes = meta.story({
  render: (args) => (
    <div className="grid w-72 gap-3">
      {FIELD_SIZES.map((s) => (
        <Autocomplete key={s} {...args} size={s} aria-label={`Size ${s}`} />
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const s of FIELD_SIZES) {
      await expect(canvas.getByRole("combobox", { name: `Size ${s}` }).getBoundingClientRect().height).toBe(FIELD_SIZE_SPECS[s].height);
    }
  },
});

export const Invalid = meta.story({
  args: { "aria-invalid": true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Tag" })).toHaveAttribute("aria-invalid", "true");
  },
});

export const Disabled = meta.story({
  args: { disabled: true, defaultValue: "fix" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Tag" })).toBeDisabled();
  },
});
