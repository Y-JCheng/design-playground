import { expect, fn } from "storybook/test";
import preview from "../../../.storybook/preview";
import { contrast, pixel } from "../theme/contrast";
import { Button } from "./Button";
import { TextLink } from "./TextLink";

const meta = preview.meta({
  component: TextLink,
  args: { href: "#billing", children: "billing terms" },
  render: (args) => (
    <p className="w-96 text-body1 text-text-primary">
      Your plan renews soon. Read the <TextLink {...args} /> before you change seats.
    </p>
  ),
});

// a link in a sentence: a real <a>, underlined at rest, no role="button"
export const Default = meta.story({
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "billing terms" });
    await expect(link.tagName).toBe("A");
    await expect(link).toHaveAttribute("href", "#billing");
    await expect(link).not.toHaveAttribute("role");
    await expect(getComputedStyle(link).textDecorationLine).toBe("underline");
  },
});

// the click area is the text: no padding, so it takes the size of the sentence
export const HugsText = meta.story({
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "billing terms" });
    const cs = getComputedStyle(link);
    await expect(cs.paddingLeft).toBe("0px");
    await expect(cs.paddingRight).toBe("0px");
    await expect(cs.fontSize).toBe(getComputedStyle(link.parentElement!).fontSize);
    await expect(cs.display).toBe("inline");
  },
});

// Enter follows it, Space does not (a link is not a button)
export const Keyboard = meta.story({
  args: { onClick: fn((e: { preventDefault: () => void }) => e.preventDefault()) },
  play: async ({ args, canvas, userEvent }) => {
    const link = canvas.getByRole("link", { name: "billing terms" });
    await userEvent.tab();
    await expect(link).toHaveFocus();
    await userEvent.keyboard(" ");
    await expect(args.onClick).not.toHaveBeenCalled();
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

// hover thickens the underline and deepens the colour; forced with data-state (a real :hover can't be triggered)
export const HoverState = meta.story({
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "billing terms" });
    const rest = getComputedStyle(link);
    const [restColor, restWidth] = [rest.color, rest.textDecorationThickness];
    link.setAttribute("data-state", "hover");
    await expect(getComputedStyle(link).color).not.toBe(restColor);
    await expect(getComputedStyle(link).textDecorationThickness).not.toBe(restWidth);
  },
});

// focus is a ring around the text
export const FocusRing = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    const link = canvas.getByRole("link", { name: "billing terms" });
    await expect(getComputedStyle(link).boxShadow).not.toBe("none");
  },
});

// links in a text block need 4.5:1 text contrast against their background, in both themes
const textContrast = async (canvasElement: HTMLElement, name: string) => {
  const link = canvasElement.querySelector<HTMLElement>("a")!;
  const bg = getComputedStyle(document.body).backgroundColor;
  await expect(link).toHaveAccessibleName(name);
  await expect(contrast(pixel(getComputedStyle(link).color), pixel(bg))).toBeGreaterThanOrEqual(4.5);
};
export const Contrast = meta.story({ play: ({ canvasElement }) => textContrast(canvasElement, "billing terms") });
export const ContrastDark = Contrast.extend({ globals: { theme: "dark" } });

// external: new tab, rel, an icon, and a hidden hint for screen readers
export const External = meta.story({
  args: { external: true, href: "https://example.com", children: "guidance" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: /guidance/ });
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(link).toHaveAccessibleName("guidance (opens in a new tab)");
    await expect(link.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  },
});

// tone="inherit" takes the colour of the text around it
export const Inherit = meta.story({
  args: { tone: "inherit" },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "billing terms" });
    await expect(getComputedStyle(link).color).toBe(getComputedStyle(link.parentElement!).color);
  },
});

// a router link: render swaps the element and keeps the styling
export const Rendered = meta.story({
  args: { render: <a data-testid="custom" /> },
  play: async ({ canvas }) => {
    const link = canvas.getByTestId("custom");
    await expect(link).toHaveAttribute("href", "#billing");
    await expect(link).toHaveAttribute("data-slot", "text-link");
  },
});

// a standalone link Button has no side padding: hover/focus/click hug the text
export const LinkButtonHugsText = meta.story({
  render: () => (
    <Button variant="link" size="sm" href="#all">
      See all requests
    </Button>
  ),
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "See all requests" });
    const cs = getComputedStyle(link);
    await expect(cs.paddingLeft).toBe("0px");
    await expect(cs.paddingRight).toBe("0px");
    await expect(link.getBoundingClientRect().height).toBe(32);
  },
});
