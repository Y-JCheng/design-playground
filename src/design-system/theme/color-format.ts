/** Colour string helpers for token reference sheets (computed CSS colour → hex / oklch). */

export type Rgba = { r: number; g: number; b: number; a: number };

/**
 * Parses what getComputedStyle returns for `color`: `rgb(…)`, `rgba(…)`,
 * or `color(srgb r g b / a)` (used for color-mix results). Returns null otherwise.
 */
export function parseComputedColor(value: string): Rgba | null {
  const rgb = value.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/);
  if (rgb) {
    return { r: +rgb[1], g: +rgb[2], b: +rgb[3], a: parseAlpha(rgb[4]) };
  }
  const srgb = value.match(/^color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/);
  if (srgb) {
    return { r: +srgb[1] * 255, g: +srgb[2] * 255, b: +srgb[3] * 255, a: parseAlpha(srgb[4]) };
  }
  return null;
}

function parseAlpha(raw: string | undefined) {
  if (raw === undefined) return 1;
  return raw.endsWith("%") ? parseFloat(raw) / 100 : parseFloat(raw);
}

const hex2 = (n: number) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, "0");

/** `#rrggbb`, or `#rrggbbaa` when not fully opaque. */
export function toHex({ r, g, b, a }: Rgba) {
  const base = "#" + hex2(r) + hex2(g) + hex2(b);
  return a < 1 ? base + hex2(a * 255) : base;
}

const toLinear = (c: number) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
};

/** sRGB → OKLCH (Björn Ottosson's OKLab matrices), formatted like CSS: `oklch(97.5% 0.004 95)`. */
export function toOklch({ r, g, b, a }: Rgba) {
  const lr = toLinear(r);
  const lg = toLinear(g);
  const lb = toLinear(b);

  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

  const C = Math.sqrt(A * A + B * B);
  // hue is meaningless for greys; CSS writes it as 0
  const H = C < 0.0004 ? 0 : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360;

  const alpha = a < 1 ? " / " + Math.round(a * 100) + "%" : "";
  return "oklch(" + (L * 100).toFixed(1) + "% " + C.toFixed(3) + " " + H.toFixed(1) + alpha + ")";
}

/** Hex and oklch for a computed colour string, or null if it cannot be parsed. */
export function describeColor(computed: string | undefined) {
  const rgba = computed ? parseComputedColor(computed) : null;
  return rgba ? { hex: toHex(rgba), oklch: toOklch(rgba) } : null;
}
