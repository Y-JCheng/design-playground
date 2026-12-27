import { DownloadIcon } from "lucide-react";
import { expect, fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { BUTTON_SIZES, BUTTON_SIZE_SPECS, Button } from "./Button";

const meta = preview.meta({
  component: Button,
  args: { children: "Export", onClick: fn() },
});

const box = (el: Element) => el.getBoundingClientRect();
const fontPx = (el: Element) => parseFloat(getComputedStyle(el).fontSize);

export const Default = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Export" });
    // default size is md: 40px, the same height as Input
    await expect(button).toHaveAttribute("data-size", "md");
    await expect(box(button).height).toBe(40);
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

// Every size has its documented height and text size, and the variant's text colour survives.
export const Sizes = meta.story({
  render: (args) => (
    <div className="flex flex-wrap items-end gap-4">
      {BUTTON_SIZES.map((s) => (
        <Button key={s} {...args} size={s}>
          <DownloadIcon data-icon="inline-start" /> {s}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    const textSize = { xs: 12, sm: 14, md: 14, lg: 16, xl: 16 };
    const iconSize = { xs: 14, sm: 16, md: 16, lg: 20, xl: 20 };
    for (const s of BUTTON_SIZES) {
      const button = canvas.getByRole("button", { name: s });
      await expect(box(button).height).toBe(BUTTON_SIZE_SPECS[s].height);
      await expect(parseFloat(getComputedStyle(button).borderTopLeftRadius)).toBe(BUTTON_SIZE_SPECS[s].radius);
      await expect(fontPx(button)).toBe(textSize[s]);
      await expect(box(button.querySelector("svg")!).width).toBe(iconSize[s]);
      // WCAG 2.2 AA target size
      await expect(box(button).height).toBeGreaterThanOrEqual(24);
      // text stays the light primary-foreground: a size class must not knock out the colour class
      const [r] = getComputedStyle(button).color.match(/\d+/g)!.map(Number);
      await expect(r).toBeGreaterThan(200);
    }
  },
});

// iconOnly buttons are square at every size.
export const IconOnly = meta.story({
  render: (args) => (
    <div className="flex items-end gap-4">
      {BUTTON_SIZES.map((s) => (
        <Button key={s} {...args} size={s} iconOnly aria-label={"Download " + s}>
          <DownloadIcon />
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const s of BUTTON_SIZES) {
      const { width, height } = box(canvas.getByRole("button", { name: "Download " + s }));
      await expect({ width, height }).toEqual({ width: BUTTON_SIZE_SPECS[s].height, height: BUTTON_SIZE_SPECS[s].height });
    }
  },
});

// Priority without a bordered button: every variant is told apart by fill and label, never by an outline.
export const Priorities = meta.story({
  render: (args) => (
    <div className="flex flex-wrap items-center gap-4">
      {(["default", "secondary", "ghost", "destructive", "link"] as const).map((v) => (
        <Button key={v} {...args} variant={v}>
          {v}
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvas }) => {
    for (const v of ["default", "secondary", "ghost", "destructive"]) {
      const cs = getComputedStyle(canvas.getByRole("button", { name: v }));
      // no visible border on any variant (it would read as an input)
      await expect(parseFloat(cs.borderTopWidth) === 0 || cs.borderTopColor === "rgba(0, 0, 0, 0)").toBe(true);
    }
  },
});

// Water motion: the press ripple is on every button except link, and off when motion is reduced.
export const WaterMotion = meta.story({
  render: (args) => (
    <div className="flex gap-4">
      <Button {...args}>Primary</Button>
      <Button {...args} variant="link">
        Link
      </Button>
    </div>
  ),
  play: async ({ canvas }) => {
    const primary = canvas.getByRole("button", { name: "Primary" });
    const link = canvas.getByRole("button", { name: "Link" });
    await expect(primary.className).toContain("water");
    await expect(link.className).not.toContain("water");
    // pressing starts the ripple under the pointer
    primary.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, clientX: primary.getBoundingClientRect().left + 10, clientY: primary.getBoundingClientRect().top + 8 }));
    await expect(primary.style.getPropertyValue("--rx")).toBe("10px");
    await expect(primary.style.getPropertyValue("--ry")).toBe("8px");
  },
});

export const ExtraLarge = meta.story({
  args: { size: "xl", children: "Get started" },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Export" })).toBeDisabled();
  },
});

// Navigation is a real <a>: the link role, no role="button", Enter follows it but Space does not.
export const AsLink = meta.story({
  // the click handler cancels the navigation so the test page stays put
  args: { href: "#docs", variant: "link", children: "Read the docs", onClick: fn((e: { preventDefault: () => void }) => e.preventDefault()) },
  play: async ({ args, canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "Read the docs" });
    await expect(link.tagName).toBe("A");
    await expect(link).toHaveAttribute("href", "#docs");
    await expect(link).not.toHaveAttribute("role");
    await expect(link).not.toHaveAttribute("type");
    await expect(link).toHaveAttribute("data-slot", "button");
    await expect(canvas.queryByRole("button")).toBeNull();
    link.focus();
    await userEvent.keyboard(" ");
    await expect(args.onClick).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

// a filled button can be a link too, and keeps its size
export const FilledLink = meta.story({
  args: { href: "#start", children: "Get started" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Get started" });
    await expect(link).toHaveAttribute("data-size", "md");
    await expect(box(link).height).toBe(40);
  },
});

// an <a> has no `disabled`: the href goes and aria-disabled says why
export const DisabledLink = meta.story({
  args: { href: "#docs", disabled: true, children: "Read the docs" },
  play: async ({ canvas }) => {
    const el = canvas.getByText("Read the docs");
    await expect(el).not.toHaveAttribute("href");
    await expect(el).toHaveAttribute("aria-disabled", "true");
    await expect(canvas.queryByRole("link")).toBeNull();
  },
});

export const ExternalLink = meta.story({
  args: { href: "https://example.com", target: "_blank", variant: "link", children: "Example" },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Example" })).toHaveAttribute("rel", "noopener noreferrer");
  },
});
