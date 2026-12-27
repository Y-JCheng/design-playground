import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { LayoutSpacing, ProximityDemo, SpacingRules } from "./SpacingGuide";

const meta = preview.meta({
  component: LayoutSpacing,
  parameters: { layout: "padded" },
});

const px = (el: Element) => Math.round(el.getBoundingClientRect().width);

// page, section and the desktop: breakpoint all switch together at 900px.
async function expectOneBreakpoint(root: HTMLElement) {
  const page = root.querySelector('[data-layout="page"]')!;
  const section = root.querySelector('[data-layout="section"]')!;
  const demo = root.querySelector<HTMLElement>('[data-demo="desktop-gap"]')!;
  const state = {
    page: px(page),
    section: px(section),
    gap: parseFloat(getComputedStyle(demo).columnGap),
    pagePadding: parseFloat(getComputedStyle(demo).paddingLeft),
  };
  const desktop = window.innerWidth >= 900;
  await expect(state).toEqual(
    desktop ? { page: 40, section: 48, gap: 16, pagePadding: 40 } : { page: 20, section: 32, gap: 12, pagePadding: 20 },
  );
}

export const Layout = meta.story({
  play: async ({ canvasElement }) => expectOneBreakpoint(canvasElement),
});

export const LayoutMobile = meta.story({
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => expectOneBreakpoint(canvasElement),
});

// Each level of grouping is spaced wider than the level inside it.
export const Proximity = meta.story({
  render: () => <ProximityDemo />,
  play: async ({ canvasElement }) => {
    const gapOf = (el: Element) => parseFloat(getComputedStyle(el).rowGap);
    const labelToInput = gapOf(canvasElement.querySelector("[data-field]")!);
    const fieldToField = gapOf(canvasElement.querySelector("[data-group]")!);
    const groupToGroup = gapOf(canvasElement.querySelector('[data-demo="proximity"]')!);
    await expect([labelToInput, fieldToField, groupToGroup]).toEqual([4, 16, 40]);
  },
});

export const Rules = meta.story({
  render: () => <SpacingRules />,
  play: async ({ canvas }) => {
    await expect(canvas.getAllByText("Do")).toHaveLength(4);
    await expect(canvas.getByText("p-[13px] · mt-[18px]")).toBeVisible();
  },
});
