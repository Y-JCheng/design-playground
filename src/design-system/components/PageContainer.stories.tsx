import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { PAGE_CONTAINER_SIZES, PageContainer } from "./PageContainer";

const meta = preview.meta({
  component: PageContainer,
  parameters: { layout: "fullscreen" },
  // a flex column, as the app shell is, so `flex-1` has height to fill
  decorators: [(Story) => <div className="flex min-h-80 flex-col bg-bg-canvas py-4"><Story /></div>],
  render: (args) => (
    <PageContainer {...args}>
      <section className="rounded-xl bg-bg-surface p-4 text-body2">Section one</section>
      <section className="rounded-xl bg-bg-surface p-4 text-body2">Section two</section>
    </PageContainer>
  ),
});

export const Full = meta.story({
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector<HTMLElement>('[data-slot="page-container"]')!;
    await expect(getComputedStyle(el).display).toBe("flex");
    await expect(getComputedStyle(el).flexDirection).toBe("column");
    // fills the shell's height
    await expect(el.offsetHeight).toBeGreaterThan(200);
  },
});

export const Sizes = meta.story({
  render: () => (
    <>
      {PAGE_CONTAINER_SIZES.map((size) => (
        <PageContainer key={size} size={size} className="flex-none py-2">
          <div className="rounded-lg bg-bg-surface p-3 font-mono text-caption">size=&quot;{size}&quot;</div>
        </PageContainer>
      ))}
    </>
  ),
  play: async ({ canvasElement }) => {
    const widths = Object.fromEntries(
      [...canvasElement.querySelectorAll<HTMLElement>('[data-slot="page-container"]')].map((el) => [el.dataset.size, el.offsetWidth]),
    );
    // capped widths, centred; full fills the viewport
    await expect(widths.sm).toBe(672);
    await expect(widths.md).toBe(896);
    await expect(widths.full).toBeGreaterThanOrEqual(widths.md);
  },
});
