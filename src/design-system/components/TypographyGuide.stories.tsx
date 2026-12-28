import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import {
  MixedScriptDemo,
  NumeralsDemo,
  TextContrastMatrix,
  TruncationDemo,
  TypeSpecTable,
} from "./TypographyGuide";

const meta = preview.meta({
  component: TypeSpecTable,
  parameters: { layout: "padded" },
});

const cell = (root: HTMLElement, variant: string, col: string) =>
  root.querySelector<HTMLElement>(`[data-spec="${variant}"] [data-col="${col}"]`)!.textContent;

// Specs are read from the stylesheet: base, ≥900px and :lang(zh) values.
export const Specs = meta.story({
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(cell(canvasElement, "h1", "size")).toBe("3.5rem · 56px"));
    await expect(cell(canvasElement, "h1", "desktop")).toBe("6rem · 96px");
    await expect(cell(canvasElement, "h1", "weight")).toBe("300");
    await expect(cell(canvasElement, "h1", "tracking")).toBe("-1.5px");
    await expect(cell(canvasElement, "h1", "zh")).toBe("tracking 0px · line-height 1.3");
    await expect(cell(canvasElement, "body2", "size")).toBe("0.875rem · 14px");
    await expect(cell(canvasElement, "body2", "desktop")).toBe("same");
    await expect(cell(canvasElement, "body2", "leading")).toBe("1.5 · 21px");
    await expect(cell(canvasElement, "body2", "zh")).toBe("—");
  },
});

const width = (el: Element) => el.getBoundingClientRect().width;

// Tabular digits give every amount of the same length the same width.
export const Numerals = meta.story({
  render: () => <NumeralsDemo />,
  play: async ({ canvasElement }) => {
    await document.fonts.ready;
    const amounts = (kind: string) =>
      [...canvasElement.querySelectorAll(`[data-numerals="${kind}"] [data-amount]`)];
    // "$1,111.11" and "$9,870.50" have the same number of characters
    const [tA, , tB] = amounts("tabular");
    const [pA, , pB] = amounts("proportional");
    await expect(Math.abs(width(tA) - width(tB))).toBeLessThan(0.5);
    await expect(Math.abs(width(pA) - width(pB))).toBeGreaterThan(1);
  },
});

// Chinese sample gets the CJK heading metrics from its lang attribute.
export const ChineseAndLatin = meta.story({
  render: () => <MixedScriptDemo />,
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText("2026 Q4 營收總覽 Revenue")).toBeVisible();
    const h5 = canvasElement.querySelector<HTMLElement>('[data-sample="mixed"] .text-h5')!;
    const cs = getComputedStyle(h5);
    await expect(parseFloat(cs.lineHeight) / parseFloat(cs.fontSize)).toBeCloseTo(1.4, 2);
    await expect(cs.fontFamily).toMatch(/^Figtree\b.*"PingFang TC".*"Noto Sans TC"/);
  },
});

async function expectReadableContrast(root: HTMLElement) {
  const cells = () => [...root.querySelectorAll<HTMLElement>("[data-contrast]")];
  await waitFor(() => expect(cells().every((c) => c.dataset.ratio)).toBe(true));
  await expect(cells()).toHaveLength(9);
  // content tokens must pass AA (4.5:1) on every background; disabled is exempt
  for (const c of cells().filter((c) => !c.dataset.contrast!.startsWith("text-disabled"))) {
    await expect({ pair: c.dataset.contrast, ratio: Number(c.dataset.ratio) >= 4.5 }).toEqual({
      pair: c.dataset.contrast,
      ratio: true,
    });
  }
}

export const TextContrast = meta.story({
  render: () => <TextContrastMatrix />,
  play: async ({ canvasElement }) => expectReadableContrast(canvasElement),
});

export const TextContrastDark = meta.story({
  render: () => <TextContrastMatrix />,
  globals: { theme: "dark" },
  play: async ({ canvasElement }) => expectReadableContrast(canvasElement),
});

// Each pattern really truncates / clamps / stays on one line.
export const Truncation = meta.story({
  render: () => <TruncationDemo />,
  play: async ({ canvasElement }) => {
    const one = (c: string) => canvasElement.querySelector<HTMLElement>(`[data-case="${c}"]`)!;
    const truncated = one("truncate");
    await expect(truncated.scrollWidth).toBeGreaterThan(truncated.clientWidth);
    await expect(getComputedStyle(truncated).textOverflow).toBe("ellipsis");
    await expect(truncated).toHaveAttribute("title");
    const clamp = one("clamp");
    await expect(clamp.scrollHeight).toBeGreaterThan(clamp.clientHeight);
    for (const el of canvasElement.querySelectorAll<HTMLElement>('[data-case="nowrap"]')) {
      await expect(el.getClientRects()).toHaveLength(1);
    }
  },
});
