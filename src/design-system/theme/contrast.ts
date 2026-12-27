/** WCAG contrast helpers for tests and reference sheets. */

export type Rgba = [number, number, number, number];

/** Any CSS colour → [r, g, b, a(0–1)] via a 1px canvas (handles oklch, color-mix, …). */
export function pixel(color: string): Rgba {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = "#000";
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return [r, g, b, a / 255];
}

/** Colour `fg` (with its alpha) painted over the opaque colour `bg`. */
export function over(fg: Rgba, bg: Rgba): Rgba {
  const a = fg[3];
  return [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a), 1];
}

export function luminance([r, g, b]: number[]) {
  const f = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

/** WCAG contrast ratio of two opaque colours. */
export function contrast(a: number[], b: number[]) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Contrast of two CSS colour strings (alpha of `bg` is flattened onto `page`). */
export function contrastOf(fg: string, bg: string, page: string = "#ffffff") {
  return contrast(pixel(fg), over(pixel(bg), pixel(page)));
}
