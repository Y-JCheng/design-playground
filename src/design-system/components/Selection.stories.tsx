import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { RadioGroup } from "@/design-system/components/RadioGroup";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { contrast, over, pixel } from "../theme/contrast";
import { Checkbox } from "./Checkbox";
import { RadioGroupItem } from "./RadioGroupItem";
import { SELECTION_SIZES, SELECTION_SIZE_SPECS } from "./selection-states";
import { Slider } from "./Slider";
import { Switch } from "./Switch";
import { TabsList, TabsTrigger } from "./Tabs";
import { Toggle, ToggleGroup, ToggleGroupItem } from "./Toggle";

const meta = preview.meta({
  component: Checkbox,
  parameters: { layout: "padded" },
});

const box = (el: Element) => el.getBoundingClientRect();
const css = (el: Element) => getComputedStyle(el);

// ---------------------------------------------------------------- sizes

export const Sizes = meta.story({
  render: () => (
    <div className="grid gap-4">
      {SELECTION_SIZES.map((s) => (
        <div key={s} className="flex items-center gap-6">
          <Checkbox size={s} aria-label={`Checkbox ${s}`} defaultChecked />
          <Checkbox size={s} aria-label={`Checkbox off ${s}`} />
          <Checkbox size={s} aria-label={`Checkbox mixed ${s}`} indeterminate />
          <RadioGroup defaultValue="a" className="w-auto grid-flow-col">
            <RadioGroupItem value="a" size={s} aria-label={`Radio ${s}`} />
            <RadioGroupItem value="b" size={s} aria-label={`Radio off ${s}`} />
          </RadioGroup>
          <Switch size={s} aria-label={`Switch ${s}`} defaultChecked />
          <Switch size={s} aria-label={`Switch off ${s}`} />
        </div>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const s of SELECTION_SIZES) {
      const spec = SELECTION_SIZE_SPECS[s];
      const cb = canvas.getByRole("checkbox", { name: `Checkbox ${s}` });
      await expect(box(cb).width).toBe(spec.box);
      await expect(box(cb).height).toBe(spec.box);
      await expect(parseFloat(css(cb).borderTopLeftRadius)).toBe(spec.radius);
      const radio = canvas.getByRole("radio", { name: `Radio ${s}` });
      await expect(box(radio).width).toBe(spec.box);
      await expect(box(radio).height).toBe(spec.box);
      const sw = canvas.getByRole("switch", { name: `Switch ${s}` });
      await expect(box(sw).height).toBe(spec.box);
      await expect(box(sw).width).toBe(spec.trackW);
      const thumb = sw.querySelector("[data-slot=switch-thumb]")!;
      await expect(box(thumb).width).toBe(spec.thumb);
    }
  },
});

// ---------------------------------------------------------------- behaviour

export const Behaviour = meta.story({
  render: () => (
    <div className="flex items-center gap-6">
      <Checkbox aria-label="Agree" />
      <Switch aria-label="Insights" />
      <RadioGroup defaultValue="a" className="w-auto grid-flow-col">
        <RadioGroupItem value="a" aria-label="A" />
        <RadioGroupItem value="b" aria-label="B" />
      </RadioGroup>
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const cb = canvas.getByRole("checkbox", { name: "Agree" });
    cb.style.transition = "none";
    await expect(cb).not.toBeChecked();
    await userEvent.click(cb);
    await expect(cb).toBeChecked();
    // checked = filled primary
    await expect(pixel(css(cb).backgroundColor)[3]).toBe(1);

    const sw = canvas.getByRole("switch", { name: "Insights" });
    const thumb = sw.querySelector("[data-slot=switch-thumb]")!;
    const before = box(thumb).left;
    await userEvent.click(sw);
    await expect(sw).toBeChecked();
    await new Promise((r) => setTimeout(r, 250));
    await expect(box(thumb).left).toBeGreaterThan(before + 8);

    await userEvent.click(canvas.getByRole("radio", { name: "B" }));
    await expect(canvas.getByRole("radio", { name: "B" })).toBeChecked();
    await expect(canvas.getByRole("radio", { name: "A" })).not.toBeChecked();
  },
});

// ---------------------------------------------------------------- contrast (WCAG 1.4.11 / 1.4.3)

const surface = (cls: string) => (
  <div data-surface={cls} className={`${cls} flex flex-col gap-4 p-4`}>
    <div className="flex items-center gap-4">
      <Checkbox aria-label="Checkbox rest" />
      <RadioGroup className="w-auto">
        <RadioGroupItem value="x" aria-label="Radio rest" />
      </RadioGroup>
      <Switch aria-label="Switch rest" />
      <Slider aria-label="Slider" defaultValue={[40]} className="w-40" />
    </div>
    <div className="flex items-center gap-4">
      <Checkbox aria-label="Checkbox on" defaultChecked />
      <RadioGroup defaultValue="x" className="w-auto">
        <RadioGroupItem value="x" aria-label="Radio on" />
      </RadioGroup>
      <Switch aria-label="Switch on" defaultChecked />
    </div>
    <div className="flex items-center gap-4">
      <Checkbox aria-label="Checkbox bad" defaultChecked aria-invalid />
      <RadioGroup defaultValue="x" className="w-auto" aria-invalid>
        <RadioGroupItem value="x" aria-label="Radio bad" />
      </RadioGroup>
      <Switch aria-label="Switch bad" defaultChecked aria-invalid />
    </div>
    <Toggle aria-label="Toggle on" defaultPressed>
      On
    </Toggle>
    <ToggleGroup defaultValue={["on"]} data-testid="group">
      <ToggleGroupItem value="on">Pressed</ToggleGroupItem>
      <ToggleGroupItem value="off">Idle</ToggleGroupItem>
    </ToggleGroup>
    <Tabs defaultValue="a">
      <TabsList>
        <TabsTrigger value="a">Selected</TabsTrigger>
        <TabsTrigger value="b">Other</TabsTrigger>
      </TabsList>
      <TabsContent value="a">a</TabsContent>
    </Tabs>
  </div>
);

async function expectSelectionContrast(canvasElement: HTMLElement) {
  const problems: string[] = [];
  const surf = canvasElement.querySelector<HTMLElement>("[data-surface]")!;
  const behind = pixel(css(surf).backgroundColor);
  const q = (l: string) => surf.querySelector<HTMLElement>(`[aria-label="${l}"]`)!;
  for (const el of surf.querySelectorAll<HTMLElement>("button,[role=checkbox],[role=radio],[role=switch],[role=tab]")) el.style.transition = "none";

  // resting boundaries ≥ 3:1 against the surface they sit on
  for (const l of ["Checkbox rest", "Radio rest", "Switch rest"]) {
    const c = contrast(over(pixel(css(q(l)).borderTopColor), behind), behind);
    if (c < 3) problems.push(`${l} border ${c.toFixed(2)}`);
  }
  // checked fill ≥ 3:1 against the surface, and its mark ≥ 3:1 against the fill
  for (const l of ["Checkbox on", "Radio on", "Switch on"]) {
    const fill = over(pixel(css(q(l)).backgroundColor), behind);
    const c = contrast(fill, behind);
    if (c < 3) problems.push(`${l} fill ${c.toFixed(2)}`);
    const mark = l === "Switch on" ? css(q(l).querySelector("[data-slot=switch-thumb]")!).backgroundColor : css(q(l).firstElementChild ?? q(l)).color;
    const m = l === "Radio on" ? css(q(l).querySelector("[data-slot=radio-group-indicator] > span")!).backgroundColor : mark;
    const mc = contrast(fill, over(pixel(m), fill));
    if (mc < 3) problems.push(`${l} mark ${mc.toFixed(2)}`);
  }
  // invalid + checked: a solid red fill (not the primary blue) inside a double ring, and the fill reads ≥3:1 on the surface
  for (const l of ["Checkbox bad", "Radio bad", "Switch bad"]) {
    const el = q(l);
    el.style.transition = "none";
    const good = css(q(l.replace("bad", "on"))).backgroundColor;
    if (css(el).backgroundColor === good) problems.push(`${l} fill did not change`);
    const f = pixel(css(el).backgroundColor);
    if (!(f[0] > f[2] + 40)) problems.push(`${l} fill is not red`);
    if (!css(el).boxShadow.includes("0px 0px 0px 4px")) problems.push(`${l} has no outer ring`);
    const c = contrast(over(f, behind), behind);
    if (c < 3) problems.push(`${l} fill ${c.toFixed(2)}`);
  }
  // unchecked switch thumb vs its track fill
  const sw = q("Switch rest");
  const track = over(over(pixel(css(sw).backgroundColor), behind), behind);
  const thumb = pixel(css(sw.querySelector("[data-slot=switch-thumb]")!).backgroundColor);
  const tc = contrast(track, over(thumb, track));
  if (tc < 3) problems.push(`Switch thumb ${tc.toFixed(2)}`);
  // slider thumb border vs surface
  const st = surf.querySelector<HTMLElement>("[data-slot=slider-thumb]")!;
  const sc = contrast(over(pixel(css(st).borderTopColor), behind), behind);
  if (sc < 3) problems.push(`Slider thumb ${sc.toFixed(2)}`);
  // selected toggle and selected tab: label ≥ 4.5:1 on their fill
  for (const el of [surf.querySelector<HTMLElement>('[aria-label="Toggle on"]')!, surf.querySelector<HTMLElement>('[role=tab][aria-selected=true]')!]) {
    const fill = over(pixel(css(el).backgroundColor), behind);
    const c = contrast(fill, pixel(css(el).color));
    if (c < 4.5) problems.push(`${el.textContent} label ${c.toFixed(2)}`);
  }
  // toggle group: pressed = filled primary label ≥4.5:1; idle = info label on the tray ≥4.5:1
  const tray = surf.querySelector<HTMLElement>('[data-testid="group"]')!;
  const trayFill = over(pixel(css(tray).backgroundColor), behind);
  const pressedItem = tray.querySelector<HTMLElement>('[aria-pressed=true]')!;
  const idleItem = tray.querySelector<HTMLElement>('[aria-pressed=false]')!;
  pressedItem.style.transition = "none";
  const pc = contrast(over(pixel(css(pressedItem).backgroundColor), trayFill), pixel(css(pressedItem).color));
  if (pc < 4.5) problems.push(`group pressed label ${pc.toFixed(2)}`);
  const ic = contrast(trayFill, over(pixel(css(idleItem).color), trayFill));
  if (ic < 4.5) problems.push(`group idle label ${ic.toFixed(2)}`);
  const other = surf.querySelector<HTMLElement>("[role=tab][aria-selected=false]")!;
  const list = other.parentElement!;
  const oc = contrast(over(pixel(css(list).backgroundColor), behind), pixel(css(other).color));
  if (oc < 4.5) problems.push(`inactive tab ${oc.toFixed(2)}`);
  if (problems.length) throw new Error("Selection contrast problems → " + problems.join(", "));
}

export const Contrast = meta.story({
  render: () => surface("bg-bg-surface"),
  play: async ({ canvasElement }) => expectSelectionContrast(canvasElement),
});

export const ContrastDark = meta.story({
  globals: { theme: "dark" },
  render: () => surface("bg-bg-surface"),
  play: async ({ canvasElement }) => expectSelectionContrast(canvasElement),
});

// ---------------------------------------------------------------- toggle + tabs

export const ToggleAndTabs = meta.story({
  render: () => (
    <div className="grid gap-4">
      {(["sm", "md", "lg", "xl"] as const).map((s) => (
        <ToggleGroup key={s} size={s} defaultValue={["day"]} data-testid={`group-${s}`}>
          <ToggleGroupItem value="day">Day</ToggleGroupItem>
          <ToggleGroupItem value="week">Week</ToggleGroupItem>
        </ToggleGroup>
      ))}
      {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
        <Tabs key={s} defaultValue="a">
          <TabsList size={s} data-testid={`tabs-${s}`}>
            <TabsTrigger size={s} value="a">
              One
            </TabsTrigger>
            <TabsTrigger size={s} value="b">
              Two
            </TabsTrigger>
          </TabsList>
        </Tabs>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const heights = { xs: 24, sm: 32, md: 40, lg: 48, xl: 56 };
    for (const [s, h] of Object.entries(heights)) {
      const list = canvas.getByTestId(`tabs-${s}`);
      // line style: no tray, so the list is as tall as its triggers
      await expect(box(list).height).toBe(h);
      await expect(pixel(css(list).backgroundColor)[3]).toBe(0);
      const [active] = Array.from(list.querySelectorAll<HTMLElement>("[role=tab]"));
      await expect(box(active).height).toBe(h);
      await expect(pixel(css(active).backgroundColor)[3]).toBe(0);
    }
    for (const [s, h] of Object.entries(heights).filter(([s]) => s !== "xs")) {
      const tray = canvas.getByTestId(`group-${s}`);
      // the tray is as tall as a Button of its size; items are 8px shorter (4px padding all round)
      await expect(box(tray).height).toBe(h);
      const trayRadius = { sm: 12, md: 12, lg: 16, xl: 16 }[s as "sm"];
      const itemRadius = trayRadius - 4;
      await expect(parseFloat(css(tray).borderTopLeftRadius)).toBe(trayRadius);
      await expect(pixel(css(tray).backgroundColor)[3]).toBeGreaterThan(0);
      const [pressed, idle] = Array.from(tray.querySelectorAll<HTMLElement>("button"));
      await expect(pressed).toHaveAttribute("aria-pressed", "true");
      await expect(box(pressed).height).toBe(h - 8);
      await expect(parseFloat(css(pressed).borderTopLeftRadius)).toBe(itemRadius);
      // pressed is the filled info button, idle has no fill
      await expect(pixel(css(pressed).backgroundColor)[3]).toBe(1);
      await expect(pixel(css(idle).backgroundColor)[3]).toBe(0);
    }
  },
});

export const Disabled = meta.story({
  render: () => (
    <div className="flex items-center gap-6">
      <Checkbox aria-label="Off" disabled />
      <Switch aria-label="Sw" disabled />
    </div>
  ),
  play: async ({ canvas }) => {
    await expect(css(canvas.getByRole("checkbox", { name: "Off" })).opacity).toBe("0.5");
    await expect(css(canvas.getByRole("switch", { name: "Sw" })).opacity).toBe("0.5");
  },
});

// Unchecked Checkbox and Radio are filled with the surface colour (white on light); the Switch track keeps its tint.
export const UncheckedIsSurface = meta.story({
  render: () => (
    <div className="flex items-center gap-4 rounded-xl bg-bg-canvas p-6">
      <span data-testid="surface" className="size-6 rounded-md bg-bg-surface" />
      <Checkbox aria-label="Box off" />
      <RadioGroup defaultValue="" className="w-auto">
        <RadioGroupItem value="x" aria-label="Radio off" />
      </RadioGroup>
      <Switch aria-label="Switch off" />
    </div>
  ),
  play: async ({ canvas }) => {
    const surface = css(canvas.getByTestId("surface")).backgroundColor;
    for (const el of canvas.getAllByRole("checkbox").concat(canvas.getAllByRole("radio"), canvas.getAllByRole("switch"))) el.style.transition = "none";
    await expect(css(canvas.getByRole("checkbox", { name: "Box off" })).backgroundColor).toBe(surface);
    await expect(css(canvas.getByRole("radio", { name: "Radio off" })).backgroundColor).toBe(surface);
    await expect(css(canvas.getByRole("switch", { name: "Switch off" })).backgroundColor).not.toBe(surface);
  },
});

export const UncheckedIsSurfaceDark = UncheckedIsSurface.extend({ globals: { theme: "dark" } });

// Checked and invalid: a solid red fill inside a double ring (2px gap, then a 2px red ring) for all three. The extra
// ring is the non-colour cue: red and the primary blue are nearly the same lightness for red-green colour blindness.
export const InvalidCheckedIsRedDoubleRing = meta.story({
  render: () => (
    <div className="flex items-center gap-6 rounded-xl bg-bg-surface p-6">
      <Checkbox aria-label="Box bad" defaultChecked aria-invalid />
      <RadioGroup defaultValue="x" className="w-auto" aria-invalid>
        <RadioGroupItem value="x" aria-label="Radio bad" />
      </RadioGroup>
      <Switch aria-label="Switch bad" defaultChecked aria-invalid />
      <Checkbox aria-label="Box good" defaultChecked />
    </div>
  ),
  play: async ({ canvas }) => {
    const all = [canvas.getByRole("checkbox", { name: "Box bad" }), canvas.getByRole("radio", { name: "Radio bad" }), canvas.getByRole("switch", { name: "Switch bad" })];
    for (const el of all) el.style.transition = "none";
    const good = canvas.getByRole("checkbox", { name: "Box good" });
    await expect(css(good).boxShadow).toBe("none"); // a normal checked control has no ring
    for (const el of all) {
      const bg = pixel(css(el).backgroundColor);
      await expect(bg[0]).toBeGreaterThan(bg[2] + 40); // solid red, not the primary blue
      await expect(css(el).backgroundColor).not.toBe(css(good).backgroundColor);
      const shadow = css(el).boxShadow;
      await expect(shadow).toContain("0px 0px 0px 2px"); // the 2px gap …
      await expect(shadow).toContain("0px 0px 0px 4px"); // … and the red ring around it
    }
    // aria-invalid sits on the group, not on the radio itself
    await expect(canvas.getByRole("radiogroup")).toHaveAttribute("aria-invalid", "true");
    await expect(all[1]).not.toHaveAttribute("aria-invalid");
    await expect(all[1]).toHaveAttribute("data-invalid", "true");
  },
});

export const InvalidCheckedIsRedDoubleRingDark = InvalidCheckedIsRedDoubleRing.extend({ globals: { theme: "dark" } });
// the mark on the red fill keeps ≥4.5:1 (white check on error-700 in light, dark ink on error-400 in dark)
export const InvalidCheckedMarkContrast = meta.story({
  render: () => (
    <div className="rounded-xl bg-bg-surface p-6">
      <Checkbox aria-label="Box bad" defaultChecked aria-invalid />
    </div>
  ),
  play: async ({ canvas }) => {
    const el = canvas.getByRole("checkbox", { name: "Box bad" });
    el.style.transition = "none";
    const c = contrast(pixel(css(el).backgroundColor), pixel(css(el).color));
    await expect(c).toBeGreaterThanOrEqual(4.5);
  },
});
export const InvalidCheckedMarkContrastDark = InvalidCheckedMarkContrast.extend({ globals: { theme: "dark" } });
