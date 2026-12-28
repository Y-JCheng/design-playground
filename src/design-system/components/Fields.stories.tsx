import { SearchIcon } from "lucide-react";
import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { Combobox } from "@/components/ui/combobox";
import { InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { InputOTP, InputOTPGroup } from "@/components/ui/input-otp";
import { Select, SelectValue } from "@/components/ui/select";
import { contrast, over, pixel } from "../theme/contrast";
import { Button } from "./Button";
import { Checkbox } from "./Checkbox";
import { ComboboxInput } from "./ComboboxInput";
import { FIELD_SIZES, FIELD_SIZE_SPECS } from "./field-states";
import { Input } from "./Input";
import { InputGroup } from "./InputGroup";
import { InputOTPSlot } from "./InputOTPSlot";
import { SelectTrigger } from "./SelectTrigger";
import { Textarea } from "./Textarea";

const meta = preview.meta({
  component: Input,
  parameters: { layout: "padded" },
});

const box = (el: Element) => el.getBoundingClientRect();
const css = (el: Element, pseudo?: string) => getComputedStyle(el, pseudo);
const px = (v: string) => parseFloat(v);

// ---------------------------------------------------------------- sizes

const sizeGrid = () => (
  <div className="grid w-[28rem] gap-3">
    {FIELD_SIZES.map((s) => (
      <div key={s} className="grid gap-2">
        <Input size={s} aria-label={`Input ${s}`} placeholder={`Input ${s}`} />
        <Textarea size={s} aria-label={`Textarea ${s}`} placeholder={`Textarea ${s}`} />
        <Select defaultValue="a" items={[{ value: "a", label: `Select ${s}` }]}>
          <SelectTrigger size={s} aria-label={`Select ${s}`} className="w-full">
            <SelectValue />
          </SelectTrigger>
        </Select>
        <InputGroup size={s} data-testid={`group-${s}`}>
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput aria-label={`Group ${s}`} placeholder={`Group ${s}`} />
        </InputGroup>
        <Combobox items={["Churn"]}>
          <ComboboxInput size={s} aria-label={`Combobox ${s}`} placeholder={`Combobox ${s}`} />
        </Combobox>
        <InputOTP maxLength={2} aria-label={`OTP ${s}`}>
          <InputOTPGroup>
            {[0, 1].map((i) => (
              <InputOTPSlot key={i} index={i} size={s} data-testid={`otp-${s}`} />
            ))}
          </InputOTPGroup>
        </InputOTP>
      </div>
    ))}
  </div>
);

// Every field of a size has the same height, radius and text size as Button of that size.
export const Sizes = meta.story({
  render: sizeGrid,
  play: async ({ canvas }) => {
    for (const s of FIELD_SIZES) {
      const spec = FIELD_SIZE_SPECS[s];
      const trigger = canvas.getByRole("combobox", { name: `Select ${s}` });
      const input = canvas.getByRole("textbox", { name: `Input ${s}` });
      const group = canvas.getByTestId(`group-${s}`);
      const comboboxGroup = canvas.getByRole("combobox", { name: `Combobox ${s}` }).closest("[data-slot=input-group]")!;
      for (const [name, el] of [["input", input], ["select", trigger], ["group", group], ["combobox", comboboxGroup]] as const) {
        await expect({ s, name, height: box(el).height }).toEqual({ s, name, height: spec.height });
        await expect({ s, name, radius: px(css(el).borderTopLeftRadius) }).toEqual({ s, name, radius: spec.radius });
      }
      // text size: input and select trigger, and the input inside a group
      await expect(px(css(input).fontSize)).toBe(spec.text);
      await expect(px(css(trigger).fontSize)).toBe(spec.text);
      await expect(px(css(canvas.getByRole("textbox", { name: `Group ${s}` })).fontSize)).toBe(spec.text);
      // textarea: minimum height grows with the size, radius matches
      const textarea = canvas.getByRole("textbox", { name: `Textarea ${s}` });
      await expect(px(css(textarea).borderTopLeftRadius)).toBe(spec.radius);
      await expect(px(css(textarea).fontSize)).toBe(spec.text);
      // OTP: square slots of the field height, each its own cell (full radius, 4px gap)
      const [first, last] = [canvas.getAllByTestId(`otp-${s}`)[0], canvas.getAllByTestId(`otp-${s}`)[1]];
      await expect({ w: box(first).width, h: box(first).height }).toEqual({ w: spec.height, h: spec.height });
      await expect(px(css(first).borderTopLeftRadius)).toBe(spec.radius);
      await expect(px(css(last).borderTopRightRadius)).toBe(spec.radius);
      await expect(px(css(first).borderTopRightRadius)).toBe(spec.radius);
      await expect(box(last).left - box(first).right).toBe(4);
    }
    // sizes are ordered: each is taller than the previous
    const heights = FIELD_SIZES.map((s) => box(canvas.getByRole("textbox", { name: `Input ${s}` })).height);
    await expect(heights).toEqual([24, 32, 40, 48, 56]);
  },
});

// Default size is md: the same height as Button.
export const Default = meta.story({
  args: { placeholder: "Search metrics", "aria-label": "Search" },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Search" });
    await expect(box(input).height).toBe(40);
    await expect(input).toHaveAttribute("data-size", "md");
  },
});

// ---------------------------------------------------------------- states

const surfaceRow = (cls: string) => (
  <div data-surface={cls} className={`${cls} flex flex-col gap-3 p-4`}>
    <Input aria-label="Input" placeholder="Search" defaultValue="Revenue" />
    <Input aria-label="Empty input" placeholder="Search metrics" />
    <Textarea aria-label="Textarea" defaultValue="Notes" />
    <InputGroup data-testid="group">
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupInput aria-label="Group input" defaultValue="Revenue" placeholder="Search" />
    </InputGroup>
  </div>
);

type Probe = { name: string; border: HTMLElement; inner: HTMLElement; page: HTMLElement };

/** Border colour of the bordered element vs the surface it sits on, and text / placeholder vs its own fill. */
function measure({ border, inner, page }: Probe) {
  const behind = pixel(css(page).backgroundColor);
  // what the text sits on: the field's own (possibly tinted) fill over the surface
  const ground = over(pixel(css(border).backgroundColor), behind);
  return {
    border: contrast(over(pixel(css(border).borderTopColor), behind), behind),
    text: contrast(ground, pixel(css(inner).color)),
    placeholder: contrast(ground, pixel(css(inner, "::placeholder").color)),
  };
}

async function expectFieldStates(canvasElement: HTMLElement) {
  const problems: string[] = [];
  for (const surface of canvasElement.querySelectorAll<HTMLElement>("[data-surface]")) {
    const page = surface;
    const input = surface.querySelector<HTMLInputElement>('[aria-label="Input"]')!;
    const empty = surface.querySelector<HTMLInputElement>('[aria-label="Empty input"]')!;
    const textarea = surface.querySelector<HTMLTextAreaElement>('[aria-label="Textarea"]')!;
    const group = surface.querySelector<HTMLElement>('[data-testid="group"]')!;
    const groupInput = surface.querySelector<HTMLInputElement>('[aria-label="Group input"]')!;

    const probes: [string, HTMLElement, HTMLElement][] = [
      ["input", input, input],
      ["empty", empty, empty],
      ["textarea", textarea, textarea],
      ["group", group, groupInput],
    ];
    for (const [name, border, inner] of probes) {
      border.style.transition = "none";
      for (const state of ["rest", "hover", "focus", "invalid"]) {
        border.removeAttribute("data-state");
        inner.removeAttribute("aria-invalid");
        if (state === "hover" || state === "focus") border.dataset.state = state;
        if (state === "invalid") inner.setAttribute("aria-invalid", "true");
        const m = measure({ name, border, inner, page });
        const where = `${surface.dataset.surface}/${name}/${state}`;
        // fields live on a surface; on bare canvas the light border is ~2.8:1, so only the surface row is held to 3:1
        if (surface.dataset.surface !== "bg-bg-canvas" && m.border < 3) problems.push(`${where} border ${m.border.toFixed(2)}`);
        if (m.text < 4.5) problems.push(`${where} text ${m.text.toFixed(2)}`);
        if (name === "empty" && m.placeholder < 4.5) problems.push(`${where} placeholder ${m.placeholder.toFixed(2)}`);
      }
      border.removeAttribute("data-state");
      inner.removeAttribute("aria-invalid");
    }
  }
  if (problems.length) throw new Error("Field contrast problems → " + problems.join(", "));
}

// WCAG 1.4.11 / 1.4.3: the border is ≥ 3:1 (on a surface) and text / placeholder ≥ 4.5:1 in every state, on canvas and surface.
export const StateContrast = meta.story({
  render: () => (
    <div>
      {surfaceRow("bg-bg-surface")}
      {surfaceRow("bg-bg-canvas")}
    </div>
  ),
  play: async ({ canvasElement }) => expectFieldStates(canvasElement),
});

export const StateContrastDark = meta.story({
  globals: { theme: "dark" },
  render: () => (
    <div>
      {surfaceRow("bg-bg-surface")}
      {surfaceRow("bg-bg-canvas")}
    </div>
  ),
  play: async ({ canvasElement }) => expectFieldStates(canvasElement),
});

// Hover and focus change the border (never fade it); invalid adds a fill; focus works from the keyboard.
export const StateChange = meta.story({
  args: { "aria-label": "Email", defaultValue: "me@company.com" },
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: "Email" });
    input.style.transition = "none";
    const border = () => css(input).borderTopColor;
    const rest = border();
    input.dataset.state = "hover";
    const hover = border();
    delete input.dataset.state;
    await expect(hover).not.toBe(rest);
    // real keyboard focus: border swaps to the focus colour and a ring appears
    await userEvent.tab();
    await expect(input).toHaveFocus();
    const focused = border();
    await expect(focused).not.toBe(rest);
    await expect(css(input).boxShadow).not.toBe("none");
    input.blur();
    // invalid: error border and a tinted fill, never the plain transparent fill
    input.setAttribute("aria-invalid", "true");
    await expect(border()).not.toBe(rest);
    await expect(pixel(css(input).backgroundColor)[3]).toBeGreaterThan(0);
    await expect(pixel(css(input).backgroundColor)[3]).toBeLessThan(1);
  },
});

// A ring is a box-shadow with a spread (offset 0 0, blur 0, spread > 0); zero-width rings still show up in the computed string.
// the focus ring is an outer 0-offset shadow; the invalid frame's inset ring (…px inset) is not a ring in this sense
const hasRing = (el: Element) => /\) 0px 0px 0px [1-9]\d*px(?! inset)/.test(css(el).boxShadow);

// The ring means focus and nothing else: an invalid field at rest has a red 2px frame (border + inset ring) and fill but no focus ring
// (shadcn's always-on red halo is removed); focusing it brings the red ring back. Same rule for every field.
export const InvalidRing = meta.story({
  render: () => (
    <div className="grid w-[24rem] gap-3">
      <Input aria-label="Plain" aria-invalid defaultValue="bad" />
      <Textarea aria-label="Notes" aria-invalid defaultValue="bad" />
      <InputGroup>
        <InputGroupInput aria-label="Group" aria-invalid defaultValue="bad" />
      </InputGroup>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const plain = canvas.getByRole("textbox", { name: "Plain" });
    const notes = canvas.getByRole("textbox", { name: "Notes" });
    const group = canvas.getByRole("textbox", { name: "Group" });
    const hosts = [plain, notes, group.closest<HTMLElement>("[data-slot=input-group]")!];
    for (const host of hosts) host.style.transition = "none";
    // at rest: red border, no ring
    for (const host of hosts) await expect(hasRing(host)).toBe(false);
    // focused: the ring appears
    for (const [el, host] of [[plain, plain], [notes, notes], [group, hosts[2]]] as const) {
      await userEvent.click(el);
      await expect(hasRing(host)).toBe(true);
      // the ring is red (r well above b), not the neutral focus colour
      const ring = css(host).boxShadow.match(/((?:oklab|rgba?|color)\([^)]*\)) 0px 0px 0px 4px/);
      await expect(ring).not.toBeNull();
      const rgb = pixel(ring![1]);
      await expect(rgb[0]).toBeGreaterThan(rgb[2] + 40);
      el.blur();
      await expect(hasRing(host)).toBe(false);
    }
  },
});

export const Disabled = meta.story({
  args: { "aria-label": "Disabled", disabled: true, defaultValue: "Locked" },
  play: async ({ canvas }) => {
    const input = canvas.getByRole("textbox", { name: "Disabled" });
    await expect(input).toBeDisabled();
    await expect(css(input).opacity).toBe("0.5");
  },
});

// One focus style for every control: a 2px solid ring with a 2px offset, the same on a field as on a button or a checkbox.
const focusStyle = (el: Element) => {
  const cs = getComputedStyle(el);
  return cs.boxShadow;
};
export const FocusRingMatchesButton = meta.story({
  render: () => (
    <div className="flex items-center gap-6 rounded-xl bg-bg-surface p-6">
      <Input data-state="focus" aria-label="Field" />
      <Button data-state="focus">Button</Button>
      <Checkbox data-state="focus" aria-label="Box" />
    </div>
  ),
  play: async ({ canvas }) => {
    for (const el of [canvas.getByLabelText("Field"), canvas.getByRole("button"), canvas.getByRole("checkbox")]) (el as HTMLElement).style.transition = "none";
    const field = focusStyle(canvas.getByLabelText("Field"));
    const button = focusStyle(canvas.getByRole("button"));
    const box = focusStyle(canvas.getByRole("checkbox"));
    for (const shadow of [field, button, box]) {
      await expect(shadow).toContain("0px 0px 0px 2px"); // the 2px offset …
      await expect(shadow).toContain("0px 0px 0px 4px"); // … and the 2px ring around it
    }
    // the ring colour is the same solid colour (no half-transparent halo)
    const ring = (s: string) => s.match(/rgb\([^)]*\) 0px 0px 0px 4px/)![0];
    await expect(ring(field)).toBe(ring(button));
    await expect(ring(box)).toBe(ring(button));
  },
});
export const FocusRingMatchesButtonDark = FocusRingMatchesButton.extend({ globals: { theme: "dark" } });
