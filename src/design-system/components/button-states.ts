import type { PointerEvent } from "react";

/**
 * Interaction states shared by Button and SentimentButton.
 *
 * Instead of fading the fill with opacity (which lets the page show through
 * and lowers text contrast), hover and pressed mix a thin layer of the
 * control's own "ink" into its fill:
 *
 *   --btn-bg    the resting fill (unset = transparent)
 *   --btn-ink   the colour mixed in (unset = the label colour, currentColor)
 *   --state-hover / --state-pressed   layer strength, in semantic.css (filled controls: the -filled pair)
 *
 * Filled controls set --btn-ink to --foreground, which is always the opposite
 * of the label, so the fill moves away from the label and contrast only goes
 * up. Tinted / outline / subtle controls mix their label colour, giving a
 * slightly deeper tint of the same hue.
 *
 * `data-state="hover|pressed|focus"` forces a state, for reference sheets and
 * tests (a real :hover can't be triggered from a test).
 *
 * Class names are written out in full so Tailwind can detect them. The
 * leading and trailing variants exist to win over shadcn's own hover / ring /
 * translate classes through tailwind-merge.
 */
export const stateLayer = [
  "bg-[color:var(--_bg)] hover:bg-[color:var(--_bg)] active:bg-[color:var(--_bg)]",
  "[--_bg:color-mix(in_srgb,var(--btn-bg,transparent),var(--btn-ink,currentColor)_var(--_mix,0%))]",
  "hover:[--_mix:var(--state-hover)] active:[--_mix:var(--state-pressed)]",
  "data-[state=hover]:[--_mix:var(--state-hover)] data-[state=pressed]:[--_mix:var(--state-pressed)]",
  "disabled:[--_mix:0%]",
  "transition-[background-color,border-color,box-shadow] duration-150 ease-out",
  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "data-[state=focus]:ring-2 data-[state=focus]:ring-ring data-[state=focus]:ring-offset-2 data-[state=focus]:ring-offset-background",
  "active:not-aria-[haspopup]:translate-y-0",
].join(" ");

/**
 * Water motion (tokens/motion.css): a ripple on press. Every button with
 * a fill or a tinted hover takes it; link buttons don't. Pair with `onPointerDown={rippleOrigin}`
 * so the ripple starts under the pointer.
 */
export const water = "water";

/** Starts the press ripple at the pointer instead of the centre. Call it from onPointerDown. */
export function rippleOrigin(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  const box = el.getBoundingClientRect();
  el.style.setProperty("--rx", `${event.clientX - box.left}px`);
  el.style.setProperty("--ry", `${event.clientY - box.top}px`);
}

/**
 * The soft lift of filled controls: a short shadow, tinted by the button's own fill. Filled controls also
 * use the stronger state layer (--state-hover-filled / --state-pressed-filled): on a solid fill the usual
 * 6% moves the lightness by under 2 L*, which is not visible.
 */
export const raised =
  "[--state-hover:var(--state-hover-filled)] [--state-pressed:var(--state-pressed-filled)] [--water-mix:14%] [--shadow-tint:var(--btn-bg)] shadow-control hover:shadow-control-hover active:shadow-none data-[state=hover]:shadow-control-hover data-[state=pressed]:shadow-none";

/**
 * Link buttons have no fill: hover underlines, and no state layer is mixed in. They also have no horizontal
 * padding, so the hover, focus ring and click area hug the text instead of an invisible padded box (the
 * height stays, as the 24px+ target for a standalone link). For a link inside a sentence use `TextLink`.
 */
export const linkState =
  "px-0 has-data-[icon=inline-start]:pl-0 has-data-[icon=inline-end]:pr-0 underline-offset-4 hover:underline data-[state=hover]:underline hover:[--_mix:0%] active:[--_mix:0%] data-[state=hover]:[--_mix:0%] data-[state=pressed]:[--_mix:0%]";
