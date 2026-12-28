/**
 * Rows of menus and lists (DropdownMenu items, checkbox / radio items, sub-triggers).
 *
 *   size     32px tall (= Button sm), 8px radius = the menu's 12px radius − its 4px padding
 *   hover /  a thin layer of the foreground mixed into the row (--state-hover, --state-pressed),
 *   focus    the same mix Button uses, never an opacity fade; keyboard focus uses the same look
 *   checked  the soft info tint (selected-bg / selected-text), as for any selected list row
 *   disabled 50% opacity
 * The row's resting colour is held in --_base so the hover mix works on top of the checked tint too.
 */
export const menuRow = [
  "h-8 gap-2 rounded-md px-2 py-0 text-body2",
  "[--_base:var(--popover)] data-checked:[--_base:var(--selected-bg)] data-checked:text-selected-text",
  "bg-[color-mix(in_srgb,var(--_base),var(--foreground)_var(--_mix,0%))]",
  "focus:[--_mix:var(--state-hover)] data-highlighted:[--_mix:var(--state-hover)] active:[--_mix:var(--state-pressed)]",
  "focus:bg-[color-mix(in_srgb,var(--_base),var(--foreground)_var(--_mix,0%))] data-highlighted:bg-[color-mix(in_srgb,var(--_base),var(--foreground)_var(--_mix,0%))]",
  "data-popup-open:[--_mix:var(--state-hover)] data-open:[--_mix:var(--state-hover)]",
  "data-popup-open:bg-[color-mix(in_srgb,var(--_base),var(--foreground)_var(--_mix,0%))] data-open:bg-[color-mix(in_srgb,var(--_base),var(--foreground)_var(--_mix,0%))]",
  "transition-colors duration-100",
].join(" ");
