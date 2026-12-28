import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Input } from "./input";
import { Label } from "./label";
import { Textarea } from "./textarea";

const meta = preview.meta({
  component: Input,
  args: { placeholder: "Search metrics" },
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByPlaceholderText("Search metrics");
    await userEvent.type(input, "revenue");
    await expect(input).toHaveValue("revenue");
  },
});

export const WithLabel = meta.story({
  render: (args) => (
    <div className="grid w-72 gap-1.5">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" {...args} placeholder="you@company.com" />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByLabelText("Email")).toBeVisible();
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByPlaceholderText("Search metrics")).toBeDisabled();
  },
});

export const Invalid = meta.story({
  args: { "aria-invalid": true, defaultValue: "not an email" },
  play: async ({ canvas }) => {
    await expect(canvas.getByDisplayValue("not an email")).toBeInvalid();
  },
});

export const TextareaField = meta.story({
  render: () => (
    <div className="grid w-72 gap-1.5">
      <Label htmlFor="notes">Notes</Label>
      <Textarea id="notes" placeholder="Add context for this metric" />
    </div>
  ),
});
