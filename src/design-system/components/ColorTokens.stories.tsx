import { expect, spyOn, waitFor, within } from "storybook/test";
import { contrastOf } from "../theme/contrast";
import preview from "../../../.storybook/preview";
import { ColorTokens } from "./ColorTokens";

const meta = preview.meta({
  component: ColorTokens,
  parameters: { layout: "fullscreen" },
});

export const Light = meta.story({
  globals: { theme: "light" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("bg-canvas")).toBeVisible();
    await expect(canvas.queryByText("Status pills")).toBeNull();
    await expect(canvas.getByText("status-error-text")).toBeVisible();
  },
});

/** Resolve a colour through a probe so `var(--x)` compares as a concrete rgb value. */
function resolve(el: HTMLElement, value: string) {
  const probe = el.ownerDocument.createElement("span");
  probe.style.color = value;
  el.appendChild(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}

// The labels under each tile must match what semantic.css really resolves to.
async function expectLabelsMatch(root: HTMLElement, mode: "light" | "dark") {
  const tiles = root.querySelectorAll<HTMLElement>(`[data-token][data-${mode}]`);
  await expect(tiles.length).toBeGreaterThan(20);
  for (const tile of tiles) {
    const actual = resolve(tile, `var(--${tile.dataset.token})`);
    const expected = resolve(tile, `var(--${tile.dataset[mode]})`);
    await expect(`${tile.dataset.token}: ${actual}`).toBe(`${tile.dataset.token}: ${expected}`);
  }
}

export const MappingMatchesLight = meta.story({
  globals: { theme: "light" },
  play: async ({ canvasElement }) => {
    await expectLabelsMatch(canvasElement, "light");
  },
});

export const MappingMatchesDark = meta.story({
  globals: { theme: "dark" },
  play: async ({ canvasElement }) => {
    await expectLabelsMatch(canvasElement, "dark");
  },
});

const scaleNames = [
  "stone", "navy", "aqua", "info", "success",
  "warning", "error", "indigo", "terracotta", "violet",
];
// Only the steps semantic.css points at are shown (not the whole 50–950 scale); the half steps are part of them.
const usedSteps: Record<string, string[]> = {
  stone: ["50", "100", "200", "500", "525", "550", "700", "800", "950"],
  navy: ["50", "300", "400", "425", "450", "500", "700", "800", "900", "950"],
  aqua: ["100", "300", "600", "800"],
  info: ["100", "300", "500", "575", "800"],
  success: ["100", "400", "600", "800"],
  warning: ["100", "400", "600", "800"],
  error: ["100", "400", "600", "800"],
  indigo: ["400", "700"],
  terracotta: ["500", "600"],
  violet: ["400", "700"],
};

export const Palette = meta.story({
  globals: { theme: "light" },
  play: async ({ canvasElement }) => {
    for (const name of scaleNames) {
      const card = canvasElement.querySelector(`[data-scale="${name}"]`);
      await expect(card).not.toBeNull();
      // just the steps in use, in order, with a hex label and an oklch value for the tooltip
      const rows = card!.querySelectorAll<HTMLElement>("[data-step]");
      await expect([...rows].map((r) => r.dataset.step)).toEqual(usedSteps[name]);
      for (const row of rows) {
        await waitFor(() => expect(row.querySelector("[data-hex]")!.textContent).toMatch(/^#[0-9a-f]{6}$/));
        await expect(row.querySelector("button")!.dataset.oklch).toMatch(/^oklch\(/);
      }
    }
    // no step that no token uses (the full scale is not listed)
    await expect(canvasElement.querySelector('[data-scale="stone"] [data-step="600"]')).toBeNull();
    await expect(canvasElement.querySelector("[data-half-step]")).toBeNull();
  },
});

export const HoverAndCopy = meta.story({
  globals: { theme: "light" },
  beforeEach() {
    // keep the test off the real clipboard
    spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const swatch = canvas.getByRole("button", { name: "Copy --stone-500" });
    const body = within(canvasElement.ownerDocument.body);

    await waitFor(() => expect(swatch.dataset.oklch).toMatch(/^oklch\(/));
    await userEvent.hover(swatch);
    await waitFor(() => expect(body.getByText(swatch.dataset.oklch!)).toBeVisible());

    await userEvent.click(swatch);
    await expect(navigator.clipboard.writeText).toHaveBeenCalledWith("--stone-500");
    await waitFor(() => expect(body.getByText("Copied --stone-500")).toBeVisible());
  },
});

// Paint the colour on a 1px canvas and read it back: always sRGB bytes,
// whatever syntax went in (rgb, color(srgb …), oklch …).
const pixel = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
const channels = (css: string) => {
  pixel.clearRect(0, 0, 1, 1);
  pixel.fillStyle = css;
  pixel.fillRect(0, 0, 1, 1);
  return [...pixel.getImageData(0, 0, 1, 1).data.slice(0, 3)];
};

// The browser's own parser is the reference: hex and oklch must both give back the token's colour.
export const ValuesRoundTrip = meta.story({
  globals: { theme: "light" },
  play: async ({ canvasElement }) => {
    const tiles = canvasElement.querySelectorAll<HTMLElement>("[data-token], [data-step]");
    await expect(tiles.length).toBeGreaterThan(70);
    for (const el of tiles) {
      const hex = el.querySelector("[data-hex]");
      await waitFor(() => expect(hex!.textContent).not.toBe(""));
      const swatch = el.querySelector<HTMLElement>("button")!;
      const want = channels(getComputedStyle(swatch).backgroundColor);
      for (const text of [hex!.textContent!, swatch.dataset.oklch!]) {
        const got = channels(text);
        // ≤2: rounding of the printed values plus un-premultiplying alpha tints
        got.forEach((c, i) => expect(Math.abs(c - want[i])).toBeLessThanOrEqual(2));
      }
    }
  },
});

export const Dark = meta.story({
  globals: { theme: "dark" },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("bg-canvas")).toBeVisible();
    await expect(document.documentElement).toHaveClass("dark");
  },
});

// Half steps are ordinary steps of their scale and have a hex + oklch value of their own.
export const HalfSteps = meta.story({
  globals: { theme: "light" },
  play: async ({ canvasElement }) => {
    for (const [scale, step] of [["stone", "550"], ["navy", "450"], ["info", "575"]]) {
      const card = canvasElement.querySelector<HTMLElement>(`[data-scale="${scale}"] [data-step="${step}"]`)!;
      await waitFor(() => expect(card.querySelector("[data-hex]")!.textContent).toMatch(/^#[0-9a-f]{6}$/));
      await expect(card.querySelector("button")!.dataset.oklch).toMatch(/^oklch\(/);
    }
  },
});

const cssColor = (token: string) => {
  const probe = document.createElement("span");
  probe.style.color = `var(--${token})`;
  document.body.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
};

// WCAG 1.4.11: the boundary of a control must be ≥ 3:1 against what it sits on;
// WCAG 1.4.3: selected text ≥ 4.5:1 on the selected fill and on the surface.
async function expectControlContrast() {
  const border = cssColor("border-control");
  for (const bg of ["bg-canvas", "bg-surface", "bg-subtle"]) {
    const ratio = contrastOf(border, cssColor(bg));
    await expect({ bg, ok: ratio >= 3 }).toEqual({ bg, ok: true });
  }
  const page = cssColor("bg-surface");
  await expect(contrastOf(cssColor("selected-text"), cssColor("selected-bg"), page)).toBeGreaterThanOrEqual(4.5);
  await expect(contrastOf(cssColor("selected-text"), page)).toBeGreaterThanOrEqual(4.5);
}

export const ControlContrast = meta.story({
  globals: { theme: "light" },
  play: expectControlContrast,
});

export const ControlContrastDark = meta.story({
  globals: { theme: "dark" },
  play: expectControlContrast,
});
