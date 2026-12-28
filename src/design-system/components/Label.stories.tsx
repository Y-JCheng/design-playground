import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Input } from "@/design-system/components/Input";
import { contrast, pixel } from "../theme/contrast";
import { Checkbox } from "./Checkbox";
import { Switch } from "./Switch";
import { FIELD_SIZES } from "./field-states";
import { Field, Label } from "./Label";

const meta = preview.meta({
  component: Label,
  args: { children: "Email" },
});

export const Default = meta.story({
  render: (args) => (
    <div className="flex w-72 flex-col gap-1.5">
      <Label {...args} htmlFor="label-default" />
      <Input id="label-default" placeholder="you@company.com" />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    // clicking the label focuses its field
    await userEvent.click(canvas.getByText("Email"));
    await expect(canvas.getByPlaceholderText("you@company.com")).toHaveFocus();
  },
});

// xs and sm are 12px, md and lg 14px, xl 16px, all weight 600
export const Sizes = meta.story({
  render: () => (
    <div className="flex flex-col gap-4">
      {FIELD_SIZES.map((s) => (
        <Label key={s} size={s}>
          {"Label " + s}
        </Label>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const expected = { xs: "12px", sm: "12px", md: "14px", lg: "14px", xl: "16px" };
    for (const s of FIELD_SIZES) {
      const style = getComputedStyle(canvas.getByText("Label " + s));
      await expect(style.fontSize).toBe(expected[s]);
      await expect(style.fontWeight).toBe("600");
    }
  },
});

export const Required = meta.story({
  render: () => (
    <div className="flex w-72 flex-col gap-1.5">
      <Label htmlFor="label-req" required>
        Work email
      </Label>
      <Input id="label-req" required />
    </div>
  ),
  play: async ({ canvas }) => {
    // the asterisk is decoration: the field's accessible name stays "Work email"
    await expect(canvas.getByRole("textbox", { name: "Work email" })).toBeRequired();
    await expect(canvas.getByText("*")).toHaveAttribute("aria-hidden", "true");
  },
});

// the gap between label and field grows with the size: 4 · 4 · 6 · 8 · 8px
export const FieldGap = meta.story({
  render: () => (
    <div className="flex flex-col gap-8">
      {FIELD_SIZES.map((s) => (
        <Field key={s} size={s} htmlFor={"fg-" + s} label={"Name " + s} description="As on your passport." className="w-72">
          <Input id={"fg-" + s} size={s} />
        </Field>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const expected = { xs: 4, sm: 4, md: 6, lg: 8, xl: 8 };
    for (const s of FIELD_SIZES) {
      const label = canvas.getByText("Name " + s);
      const input = canvas.getByLabelText("Name " + s);
      const gap = input.getBoundingClientRect().top - label.getBoundingClientRect().bottom;
      await expect(Math.round(gap)).toBe(expected[s]);
    }
  },
});

export const WithError = meta.story({
  render: () => (
    <Field htmlFor="fe" label="Email" error="Enter a valid email address." className="w-72">
      <Input id="fe" aria-invalid defaultValue="not an email" />
    </Field>
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Enter a valid email address.")).toBeVisible();
  },
});

export const Dark = meta.story({
  globals: { theme: "dark" },
  render: () => (
    <Field htmlFor="fd" label="Email" required description="We never share it." className="w-72">
      <Input id="fd" />
    </Field>
  ),
});

const errorColour = () => getComputedStyle(document.querySelector("[data-testid=ref]")!).color;
const ref = <span data-testid="ref" className="text-status-error-text">ref</span>;

// An aria-invalid control inside a Field turns its label red without being told.
export const InvalidTurnsLabelRed = meta.story({
  render: () => (
    <div className="flex w-72 flex-col gap-6 rounded-xl bg-bg-surface p-4">
      {ref}
      <Field htmlFor="iv-bad" label="Email bad">
        <Input id="iv-bad" aria-invalid defaultValue="nope" />
      </Field>
      <Field htmlFor="iv-ok" label="Email ok">
        <Input id="iv-ok" />
      </Field>
      <Field htmlFor="iv-err" label="Email error" error="Enter a valid email.">
        <Input id="iv-err" />
      </Field>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByText("Email bad")).color).toBe(errorColour());
    await expect(getComputedStyle(canvas.getByText("Email error")).color).toBe(errorColour()); // an error message alone is enough
    await expect(getComputedStyle(canvas.getByText("Email ok")).color).not.toBe(errorColour());
  },
});

export const InvalidTurnsLabelRedDark = InvalidTurnsLabelRed.extend({ globals: { theme: "dark" } });

// A label next to an invalid Checkbox, Radio or Switch turns red too.
export const InvalidInlineLabels = meta.story({
  render: () => (
    <div className="flex flex-col gap-3 rounded-xl bg-bg-surface p-4">
      {ref}
      <div className="flex items-center gap-2">
        <Checkbox id="ic" aria-invalid />
        <Label htmlFor="ic">Accept terms</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="isw" aria-invalid />
        <Label htmlFor="isw">Switch bad</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="iok" />
        <Label htmlFor="iok">Fine</Label>
      </div>
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(getComputedStyle(canvas.getByText("Accept terms")).color).toBe(errorColour());
    await expect(getComputedStyle(canvas.getByText("Switch bad")).color).toBe(errorColour());
    await expect(getComputedStyle(canvas.getByText("Fine")).color).not.toBe(errorColour());
  },
});

// The red label is readable: ≥4.5:1 on the surface, in both themes.
export const InvalidLabelContrast = meta.story({
  render: () => (
    <div data-testid="surface" className="rounded-xl bg-bg-surface p-4">
      <Field htmlFor="icn" label="Contrast" size="xl">
        <Input id="icn" aria-invalid />
      </Field>
    </div>
  ),
  play: async ({ canvas }) => {
    const surface = pixel(getComputedStyle(canvas.getByTestId("surface")).backgroundColor);
    const colour = pixel(getComputedStyle(canvas.getByText("Contrast")).color);
    await expect(contrast(surface, colour)).toBeGreaterThanOrEqual(4.5);
  },
});

export const InvalidLabelContrastDark = InvalidLabelContrast.extend({ globals: { theme: "dark" } });
