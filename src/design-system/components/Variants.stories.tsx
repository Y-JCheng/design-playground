import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import {
  Drawer,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { InputGroupInput } from "@/components/ui/input-group";
import { InputOTP, InputOTPGroup } from "@/components/ui/input-otp";
import { Select, SelectItem, SelectValue } from "@/components/ui/select";
import { contrast, over, pixel } from "../theme/contrast";
import { Avatar, AvatarFallback } from "./Avatar";
import { Button } from "./Button";
import { DrawerContent } from "./DrawerContent";
import { Input } from "./Input";
import { InputGroup } from "./InputGroup";
import { InputOTPSlot } from "./InputOTPSlot";
import { Kbd } from "./Kbd";
import { Progress } from "./Progress";
import { SelectContent } from "./SelectContent";
import { SelectTrigger } from "./SelectTrigger";
import { Separator } from "./Separator";
import { Textarea } from "./Textarea";

const meta = preview.meta({
  component: Input,
  parameters: { layout: "padded" },
});

const css = (el: Element) => getComputedStyle(el);
const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const VARIANTS = ["filled", "outline", "unstyled"] as const;

// ---------------------------------------------------------------- field variants

function FieldsDemo({ bg }: { bg: string }) {
  return (
    <div className={`${bg} grid w-72 gap-3 p-4`}>
      {VARIANTS.map((v) => (
        <div key={v} className="grid gap-2" data-testid={v}>
          <Input variant={v} aria-label={`input ${v}`} placeholder={v} />
          <Textarea variant={v} aria-label={`textarea ${v}`} placeholder={v} />
          <InputGroup variant={v} aria-label={`group ${v}`}>
            <InputGroupInput aria-label={`group input ${v}`} placeholder={v} />
          </InputGroup>
          <InputOTP maxLength={2} aria-label={`otp ${v}`}>
            <InputOTPGroup>
              {[0, 1].map((i) => (
                <InputOTPSlot key={i} index={i} variant={v} data-testid={`otp-${v}`} />
              ))}
            </InputOTPGroup>
          </InputOTP>
          <Select defaultValue="a" items={[{ value: "a", label: "Option A" }]}>
            <SelectTrigger variant={v} aria-label={`select ${v}`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="a">Option A</SelectItem>
            </SelectContent>
          </Select>
        </div>
      ))}
    </div>
  );
}

async function expectVariants(root: HTMLElement) {
  const problems: string[] = [];
  const page = pixel(css(root.firstElementChild!).backgroundColor);
  const probe = document.createElement("div");
  probe.className = "bg-bg-surface";
  root.appendChild(probe);
  const surfaceFill = pixel(css(probe).backgroundColor);
  probe.remove();
  for (const v of VARIANTS) {
    const els = [
      root.querySelector<HTMLElement>(`[aria-label="input ${v}"]`)!,
      root.querySelector<HTMLElement>(`[aria-label="textarea ${v}"]`)!,
      root.querySelector<HTMLElement>(`[aria-label="group ${v}"]`)!,
      root.querySelector<HTMLElement>(`[aria-label="select ${v}"]`)!,
      ...root.querySelectorAll<HTMLElement>(`[data-testid="otp-${v}"]`),
    ];
    for (const el of els) {
      el.style.transition = "none";
      const name = el.getAttribute("aria-label") ?? el.dataset.testid;
      const border = pixel(css(el).borderTopColor);
      const fill = pixel(css(el).backgroundColor);
      if (v === "filled") {
        if (fill[3] === 0) problems.push(`${name} has no fill`);
      } else if (v === "outline") {
        // the same opaque fill as a surface
        if (fill.join() !== surfaceFill.join())
          problems.push(`${name} fill ${fill} should be the surface ${surfaceFill}`);
      } else if (fill[3] !== 0) {
        problems.push(`${name} should have no fill (${fill})`);
      }
      if (v === "outline") {
        // WCAG 1.4.11: the boundary of an unfilled field must be ≥3:1 on the page
        const c = contrast(page, over(border, page));
        if (c < 3) problems.push(`${name} border ${c.toFixed(2)}`);
      }
      if (v === "unstyled" && border[3] !== 0)
        problems.push(`${name} should have no border`);
    }
  }
  if (problems.length)
    throw new Error("Variant problems → " + problems.join(", "));
}

export const FieldVariantsOnCanvas = meta.story({
  render: () => <FieldsDemo bg="bg-bg-canvas" />,
  play: async ({ canvasElement }) => expectVariants(canvasElement),
});
export const FieldVariantsOnSurface = meta.story({
  render: () => <FieldsDemo bg="bg-bg-surface" />,
  play: async ({ canvasElement }) => expectVariants(canvasElement),
});
export const FieldVariantsDark = meta.story({
  globals: { theme: "dark" },
  render: () => <FieldsDemo bg="bg-bg-surface" />,
  play: async ({ canvasElement }) => expectVariants(canvasElement),
});

// ---------------------------------------------------------------- size scales

const scales = () => (
  <div className="grid w-80 gap-4 bg-bg-surface p-4">
    <div className="grid gap-2">
      {SIZES.map((s) => (
        <Progress key={s} size={s} value={50} aria-label={`progress ${s}`} />
      ))}
    </div>
    <div className="flex items-center gap-3">
      {SIZES.map((s) => (
        <Kbd key={s} size={s} data-testid={`kbd-${s}`}>
          ⌘
        </Kbd>
      ))}
    </div>
    <div className="flex items-center gap-3">
      {(["info", "success", "warning", "error", "neutral", "ai"] as const).map(
        (c) => (
          <Avatar key={c} color={c} size="md">
            <AvatarFallback data-testid={`avatar-${c}`}>AB</AvatarFallback>
          </Avatar>
        ),
      )}
    </div>
    <div className="grid gap-2">
      {(["solid", "dashed", "dotted"] as const).map((v) => (
        <Separator key={v} variant={v} data-testid={`sep-${v}`} />
      ))}
    </div>
  </div>
);

async function expectScales(root: HTMLElement) {
  const problems: string[] = [];
  const page = pixel(css(root.firstElementChild!).backgroundColor);
  const progressH = { xs: 4, sm: 6, md: 8, lg: 12, xl: 16 };
  const kbdH = { xs: 16, sm: 20, md: 24, lg: 28, xl: 32 };
  
  for (const s of SIZES) {
    const track = root.querySelector<HTMLElement>(
      `[aria-label="progress ${s}"] [data-slot=progress-track]`,
    )!;
    if (track.offsetHeight !== progressH[s])
      problems.push(`progress ${s} ${track.offsetHeight}`);
    const kbd = root.querySelector<HTMLElement>(`[data-testid="kbd-${s}"]`)!;
    if (kbd.offsetHeight !== kbdH[s])
      problems.push(`kbd ${s} ${kbd.offsetHeight}`);
    const kc = contrast(
      over(pixel(css(kbd).backgroundColor), page),
      over(pixel(css(kbd).color), over(pixel(css(kbd).backgroundColor), page)),
    );
    if (kc < 4.5) problems.push(`kbd ${s} label ${kc.toFixed(2)}`);
  }
  for (const c of ["info", "success", "warning", "error", "neutral", "ai"]) {
    const f = root.querySelector<HTMLElement>(`[data-testid="avatar-${c}"]`)!;
    const bg = over(pixel(css(f).backgroundColor), page);
    const ac = contrast(bg, over(pixel(css(f).color), bg));
    if (ac < 4.5) problems.push(`avatar ${c} ${ac.toFixed(2)}`);
  }
  if (
    css(root.querySelector('[data-testid="sep-dashed"]')!).borderTopStyle !==
    "dashed"
  )
    problems.push("dashed separator");
  if (
    css(root.querySelector('[data-testid="sep-dotted"]')!).borderTopStyle !==
    "dotted"
  )
    problems.push("dotted separator");
  if (problems.length)
    throw new Error("Scale problems → " + problems.join(", "));
}

export const SizeScales = meta.story({
  render: scales,
  play: async ({ canvasElement }) => expectScales(canvasElement),
});
export const SizeScalesDark = meta.story({
  globals: { theme: "dark" },
  render: scales,
  play: async ({ canvasElement }) => expectScales(canvasElement),
});

// ---------------------------------------------------------------- drawer positions and sizes

export const DrawerSideAndSize = meta.story({
  render: () => (
    <Drawer swipeDirection="right">
      <DrawerTrigger render={<Button variant="secondary" className="w-fit" />}>
        Open drawer
      </DrawerTrigger>
      <DrawerContent size="lg">
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Narrow the table.</DrawerDescription>
        </DrawerHeader>
      </DrawerContent>
    </Drawer>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Open drawer" }));
    const popup = await waitFor(() => {
      const p = document.querySelector<HTMLElement>("[data-slot=drawer-popup]");
      if (!p) throw new Error("no drawer");
      return p;
    });
    await waitFor(() =>
      expect(Math.round(popup.getBoundingClientRect().width)).toBe(576),
    ); // lg = 36rem
    // docked to the right edge once the slide-in has finished
    await waitFor(() => expect(Math.round(popup.getBoundingClientRect().right)).toBe(document.documentElement.clientWidth));
    await expect(parseFloat(css(popup).borderTopLeftRadius)).toBe(16);
    await expect(parseFloat(css(popup).borderTopRightRadius)).toBe(0);
  },
});
