import { expect } from "storybook/test";
import preview from "../../../.storybook/preview";
import { TypeScale } from "./TypeScale";

const meta = preview.meta({
  component: TypeScale,
  parameters: { layout: "fullscreen" },
});

const px = (el: HTMLElement) => getComputedStyle(el).fontSize;

// The UI font is Figtree, with real (not synthesised) weights 300–900 and italics.
export const FontFamily = meta.story({
  play: async ({ canvasElement }) => {
    const family = getComputedStyle(canvasElement).fontFamily;
    await expect(family).toMatch(/^Figtree\b/);
    const name = family.split(",")[0].trim();
    await document.fonts.load(`normal 400 16px ${name}`);
    await document.fonts.load(`italic 400 16px ${name}`);
    // one variable face per style, each covering the whole 300–900 weight range
    const faces = [...document.fonts]
      .filter((f) => f.family.replace(/["']/g, "") === "Figtree" && f.status === "loaded")
      .map((f) => `${f.style} ${f.weight}`);
    await expect(faces).toContain("normal 300 900");
    await expect(faces).toContain("italic 300 900");
  },
});

// Chinese: falls through Figtree to PingFang TC (Mac) or the Noto Sans TC
// webfont, and headings drop negative tracking and get taller line-height.
export const Chinese = meta.story({
  args: { lang: "zh-Hant" },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText("營收總覽")).toBeVisible();
    const get = (v: string) => canvasElement.querySelector<HTMLElement>(`[data-variant="${v}"]`)!;
    const h1 = getComputedStyle(get("h1"));
    await expect(h1.fontFamily).toMatch(/^Figtree\b.*"PingFang TC".*"Noto Sans TC".*"Microsoft JhengHei"/);
    await expect(["0px", "normal"]).toContain(h1.letterSpacing);
    await expect(parseFloat(h1.lineHeight) / parseFloat(h1.fontSize)).toBeCloseTo(1.3, 2);
    // body keeps its metrics in Chinese
    await expect(getComputedStyle(get("body1")).letterSpacing).toBe("0.15px");
    // the Noto Sans TC webfont is wired up: its CJK slice loads on demand
    const loaded = await document.fonts.load('400 16px "Noto Sans TC"', "營收");
    await expect(loaded.length).toBeGreaterThan(0);
  },
});

// English samples keep the Latin metrics (negative tracking on h1).
export const EnglishHeadingTracking = meta.story({
  play: async ({ canvasElement }) => {
    const h1 = canvasElement.querySelector<HTMLElement>('[data-variant="h1"]')!;
    await expect(getComputedStyle(h1).letterSpacing).toBe("-1.5px");
  },
});

export const Desktop = meta.story({
  globals: { viewport: { value: "desktop" } },
  play: async ({ canvasElement }) => {
    const get = (v: string) => canvasElement.querySelector<HTMLElement>(`[data-variant="${v}"]`)!;
    // Variants that never change with width.
    await expect(px(get("body2"))).toBe("14px");
    await expect(getComputedStyle(get("body2")).fontWeight).toBe("400");
    await expect(px(get("caption"))).toBe("12px");
    await expect(getComputedStyle(get("overline")).textTransform).toBe("uppercase");
    // Headings are one of their two breakpoint sizes.
    await expect(["56px", "96px"]).toContain(px(get("h1")));
    await expect(["20px", "24px"]).toContain(px(get("h5")));
  },
});

export const Mobile = meta.story({
  globals: { viewport: { value: "mobile1" } },
});

export const Dark = meta.story({
  globals: { theme: "dark" },
});
