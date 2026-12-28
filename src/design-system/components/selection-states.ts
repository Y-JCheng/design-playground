/**
 * Sizes and states of the selection controls: Checkbox, Radio, Switch.
 *
 *   size  box   radius  icon   switch track   thumb
 *   xs    16px  4px     12px   28 × 16        10px
 *   sm    20px  4px     14px   36 × 20        14px
 *   md    24px  8px     16px   44 × 24        18px   (default)
 *   lg    28px  8px     20px   52 × 28        22px
 *   xl    32px  8px     24px   60 × 32        26px
 *
 * States:
 *   rest      Checkbox and Radio: surface fill; Switch track: field tint. 1px border-control (≥3:1, WCAG 1.4.11)
 *   hover     border-control-hover; checked controls mix a thin layer of ink into the primary fill
 *   checked   filled primary (= info blue), label colour primary-foreground
 *   focus     2px ring with an offset, same as Button
 *   invalid   red 2px frame (border + inset ring: a shape cue, not only colour) and a light error fill; checked is a solid red fill in a double ring (gap + red ring).
 *             Set `aria-invalid` on the Checkbox or Switch, and on the RadioGroup (not on each radio: ARIA allows it on the group).
 *   disabled  50% opacity
 * `data-state="hover|pressed|focus"` forces a state for reference sheets and tests.
 * Class names are written out in full so Tailwind can detect them.
 */
export const SELECTION_SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
export type SelectionSize = (typeof SELECTION_SIZES)[number];

export const SELECTION_SIZE_SPECS: Record<SelectionSize, { box: number; radius: number; icon: number; trackW: number; thumb: number }> = {
  xs: { box: 16, radius: 4, icon: 12, trackW: 28, thumb: 10 },
  sm: { box: 20, radius: 4, icon: 14, trackW: 36, thumb: 14 },
  md: { box: 24, radius: 8, icon: 16, trackW: 44, thumb: 18 },
  lg: { box: 28, radius: 8, icon: 20, trackW: 52, thumb: 22 },
  xl: { box: 32, radius: 8, icon: 24, trackW: 60, thumb: 26 },
};

export const checkboxSizeClasses: Record<SelectionSize, string> = {
  xs: "size-4 rounded-sm [&_svg]:size-3",
  sm: "size-5 rounded-sm [&_svg]:size-3.5",
  md: "size-6 rounded-md [&_svg]:size-4",
  lg: "size-7 rounded-md [&_svg]:size-5",
  xl: "size-8 rounded-md [&_svg]:size-6",
};

export const radioSizeClasses: Record<SelectionSize, string> = {
  xs: "size-4 [&_span]:size-1.5",
  sm: "size-5 [&_span]:size-2",
  md: "size-6 [&_span]:size-2.5",
  lg: "size-7 [&_span]:size-3",
  xl: "size-8 [&_span]:size-3.5",
};

/** Root (track) and thumb: the thumb travels track − thumb − 6px (1px border + 2px padding each side). */
export const switchSizeClasses: Record<SelectionSize, { root: string; thumb: string }> = {
  xs: { root: "h-4 w-7", thumb: "size-2.5 data-checked:translate-x-3" },
  sm: { root: "h-5 w-9", thumb: "size-3.5 data-checked:translate-x-4" },
  md: { root: "h-6 w-11", thumb: "size-4.5 data-checked:translate-x-5" },
  lg: { root: "h-7 w-13", thumb: "size-5.5 data-checked:translate-x-6" },
  xl: { root: "h-8 w-15", thumb: "size-6.5 data-checked:translate-x-7" },
};

const focusRing =
  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-[state=focus]:ring-2 data-[state=focus]:ring-ring data-[state=focus]:ring-offset-2 data-[state=focus]:ring-offset-background";

const checkedFill =
  "data-checked:border-transparent data-checked:hover:border-transparent data-checked:data-[state=hover]:border-transparent data-checked:bg-primary data-checked:text-primary-foreground data-checked:hover:bg-[color-mix(in_srgb,var(--primary),var(--foreground)_var(--state-hover))] data-checked:active:bg-[color-mix(in_srgb,var(--primary),var(--foreground)_var(--state-pressed))] data-checked:data-[state=hover]:bg-[color-mix(in_srgb,var(--primary),var(--foreground)_var(--state-hover))] data-checked:data-[state=pressed]:bg-[color-mix(in_srgb,var(--primary),var(--foreground)_var(--state-pressed))]";

/**
 * Invalid and checked: a solid red fill (`--invalid-fill`, error-700 in light, error-400 in dark; the mark keeps the checked
 * colour, so it is a white check on red) inside a double ring: a 2px gap of page colour, then a 2px red ring. The gap and the extra
 * ring are the non-colour cue (WCAG 1.4.1: they show in greyscale, and for red-green colour blindness, where red and the
 * primary blue are nearly the same lightness). Keyboard focus swaps the red ring for the thicker focus ring, so focus still shows.
 */
const invalidChecked = [
  "is-invalid:data-checked:border-transparent is-invalid:data-checked:hover:border-transparent is-invalid:data-checked:data-[state=hover]:border-transparent",
  "is-invalid:data-checked:ring-2 is-invalid:data-checked:ring-destructive is-invalid:data-checked:ring-offset-2 is-invalid:data-checked:ring-offset-background is-invalid:data-checked:inset-ring-0",
  "is-invalid:data-checked:focus-visible:ring-4 is-invalid:data-checked:focus-visible:ring-ring is-invalid:data-checked:data-[state=focus]:ring-4 is-invalid:data-checked:data-[state=focus]:ring-ring",
  // the fill: solid red at rest, hover and pressed (written out in full so Tailwind can detect the classes)
  "is-invalid:data-checked:bg-invalid-fill is-invalid:data-checked:hover:bg-[color-mix(in_srgb,var(--invalid-fill),var(--foreground)_var(--state-hover))] is-invalid:data-checked:active:bg-[color-mix(in_srgb,var(--invalid-fill),var(--foreground)_var(--state-pressed))] is-invalid:data-checked:data-[state=hover]:bg-[color-mix(in_srgb,var(--invalid-fill),var(--foreground)_var(--state-hover))] is-invalid:data-checked:data-[state=pressed]:bg-[color-mix(in_srgb,var(--invalid-fill),var(--foreground)_var(--state-pressed))]",
].join(" ");

function states(fill: string) {
  return [
    `border border-border-control ${fill} transition-[background-color,border-color,box-shadow] duration-150 outline-none`,
    "hover:border-border-control-hover data-[state=hover]:border-border-control-hover",
    checkedFill,
    focusRing,
    "is-invalid:border-destructive is-invalid:bg-field-invalid is-invalid:inset-ring-1 is-invalid:inset-ring-destructive",
    invalidChecked,
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
  ].join(" ");
}

/** Switch track: the faint ink fill. */
export const selectionStates = states("bg-field");
/** Checkbox: unchecked it is the surface colour (white on light), so it reads as an empty box on a card. */
export const checkboxStates = states("bg-bg-surface");
/** Radio: surface-coloured when not checked. */
export const radioStates = states("bg-bg-surface");
