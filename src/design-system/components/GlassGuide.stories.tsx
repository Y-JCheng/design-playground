import { expect, waitFor } from "storybook/test";
import preview from "../../../.storybook/preview";
import { GlassContrast, GlassRules, GlassSamples } from "./GlassGuide";

const meta = preview.meta({
  component: GlassSamples,
  parameters: { layout: "padded" },
});

// Glass = mostly opaque tinted fill + blur/saturate + soft shadow.
export const Samples = meta.story({
  play: async ({ canvasElement }) => {
    for (const name of ["tooltip", "toast", "dialog"]) {
      const el = canvasElement.querySelector<HTMLElement>(`[data-glass="${name}"]`)!;
      const cs = getComputedStyle(el);
      await expect(cs.backdropFilter).toMatch(/blur\(16px\)/);
      await expect(cs.backdropFilter).toMatch(/saturate\(1\.4\)|saturate\(140%\)/);
      await expect(cs.boxShadow).not.toBe("none");
      // translucent, but only just: the fill alpha is 0.91–0.93
      const alpha = parseFloat(cs.backgroundColor.match(/\/\s*([\d.]+)/)?.[1] ?? "1");
      await expect(alpha).toBeGreaterThan(0.85);
      await expect(alpha).toBeLessThan(1);
    }
  },
});

export const SamplesDark = meta.story({
  globals: { theme: "dark" },
  render: () => <GlassSamples />,
});

// WCAG 1.4.3: text-primary / text-secondary stay ≥ 4.5:1 on glass over pure black and pure white.
async function expectGlassContrast(canvasElement: HTMLElement) {
  const cells = () => [...canvasElement.querySelectorAll<HTMLElement>("[data-glass-contrast]")];
  await waitFor(() => expect(cells().every((c) => c.dataset.ratio)).toBe(true));
  await expect(cells()).toHaveLength(4);
  const low = cells()
    .filter((c) => Number(c.dataset.ratio) < 4.5)
    .map((c) => `${c.dataset.glassContrast} ${c.dataset.ratio}`);
  if (low.length) throw new Error("Glass text contrast below 4.5:1 → " + low.join(", "));
}

export const Contrast = meta.story({
  render: () => <GlassContrast />,
  play: async ({ canvasElement }) => expectGlassContrast(canvasElement),
});

export const ContrastDark = meta.story({
  globals: { theme: "dark" },
  render: () => <GlassContrast />,
  play: async ({ canvasElement }) => expectGlassContrast(canvasElement),
});

// The three fallbacks exist in the stylesheet: solid surface, no backdrop-filter.
export const Fallbacks = meta.story({
  render: () => <GlassRules />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Use on (not interactive)")).toBeVisible();
    await expect(canvas.getByText(/Fallback/)).toBeVisible();

    // the fallbacks are nested inside the `.glass` rule (CSS nesting)
    const rules: string[] = [];
    const walk = (list: CSSRuleList, inGlass: boolean) => {
      for (const rule of Array.from(list)) {
        const glass = inGlass || (rule instanceof CSSStyleRule && rule.selectorText === ".glass");
        if (inGlass && (rule instanceof CSSMediaRule || rule instanceof CSSSupportsRule)) rules.push(rule.cssText);
        if ("cssRules" in rule) walk((rule as CSSGroupingRule).cssRules, glass);
      }
    };
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        walk(sheet.cssRules, false);
      } catch {
        // cross-origin sheet
      }
    }
    const find = (cond: string) => rules.find((r) => r.includes(cond)) ?? "";
    await expect(find("prefers-reduced-transparency")).toMatch(/backdrop-filter:\s*none/);
    await expect(find("forced-colors")).toMatch(/backdrop-filter:\s*none/);
    await expect(find("@supports not")).toMatch(/background-color/);
  },
});
