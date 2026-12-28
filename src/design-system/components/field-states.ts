/**
 * Sizes and interaction states shared by the text-field family:
 * Input, Textarea, SelectTrigger, InputGroup (and ComboboxInput), InputOTP.
 *
 * Sizes follow Button and the radius rule: same height → same radius.
 *
 *   size   height  radius  text           padding-x
 *   xs     24px    8px     12px caption   8px
 *   sm     32px    12px    14px body2     12px   (compact)
 *   md     40px    12px    14px body2     14px   (default, = Button md)
 *   lg     48px    16px    16px body1     16px
 *   xl     56px    16px    16px body1     20px
 *
 * States (colours are tokens, so both themes work):
 *   rest      border-control  — 3:1 or more against canvas and surface (WCAG 1.4.11)
 *   hover     border-control-hover — the border moves toward the ink, never fades
 *   focus     border-ring plus the same 2px solid ring with a 2px offset as Button (keyboard focus is always visible)
 *   invalid   destructive 2px frame (border + inset ring: a shape cue, not only colour) plus a light error fill (field-invalid); red 2px ring when focused
 *   disabled  50% opacity (exempt from WCAG contrast)
 * `data-state="hover|focus"` forces a state for reference sheets and tests.
 *
 * Classes override shadcn's own through tailwind-merge, so they are passed as
 * className on top of the unchanged components/ui files. Class names are
 * written out in full so Tailwind can detect them.
 */
export const FIELD_SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
export type FieldSize = (typeof FIELD_SIZES)[number];

export const FIELD_SIZE_SPECS: Record<FieldSize, { height: number; radius: number; text: number; paddingX: number }> = {
  xs: { height: 24, radius: 8, text: 12, paddingX: 8 },
  sm: { height: 32, radius: 12, text: 14, paddingX: 12 },
  md: { height: 40, radius: 12, text: 14, paddingX: 14 },
  lg: { height: 48, radius: 16, text: 16, paddingX: 16 },
  xl: { height: 56, radius: 16, text: 16, paddingX: 20 },
};

/** Input. shadcn's `md:text-sm` is overridden too, so the size holds at every width. */
export const fieldSizeClasses: Record<FieldSize, string> = {
  xs: "h-6 rounded-md px-2 text-xs md:text-xs",
  sm: "h-8 rounded-lg px-3 text-sm md:text-sm",
  md: "h-10 rounded-lg px-3.5 text-sm md:text-sm",
  lg: "h-12 rounded-xl px-4 text-base md:text-base",
  xl: "h-14 rounded-xl px-5 text-base md:text-base",
};

/** Textarea: grows with its content from a minimum height. */
export const textareaSizeClasses: Record<FieldSize, string> = {
  xs: "min-h-12 rounded-md px-2 py-1 text-xs md:text-xs",
  sm: "min-h-16 rounded-lg px-3 py-1.5 text-sm md:text-sm",
  md: "min-h-20 rounded-lg px-3.5 py-2 text-sm md:text-sm",
  lg: "min-h-24 rounded-xl px-4 py-2.5 text-base md:text-base",
  xl: "min-h-28 rounded-xl px-5 py-3 text-base md:text-base",
};

/** SelectTrigger: height sits on shadcn's `data-[size=default]` variant, so it is overridden in kind. */
export const selectSizeClasses: Record<FieldSize, string> = {
  xs: "data-[size=default]:h-6 rounded-md py-0 pr-1.5 pl-2 text-xs",
  sm: "data-[size=default]:h-8 rounded-lg py-0 pr-2 pl-3 text-sm",
  md: "data-[size=default]:h-10 rounded-lg py-0 pr-2.5 pl-3.5 text-sm",
  lg: "data-[size=default]:h-12 rounded-xl py-0 pr-3 pl-4 text-base",
  xl: "data-[size=default]:h-14 rounded-xl py-0 pr-3.5 pl-5 text-base",
};

/** InputGroup: the group owns the border and radius; its inner input takes the text size. */
export const groupSizeClasses: Record<FieldSize, string> = {
  xs: "h-6 rounded-md [&_[data-slot=input-group-control]]:text-xs",
  sm: "h-8 rounded-lg [&_[data-slot=input-group-control]]:text-sm",
  md: "h-10 rounded-lg [&_[data-slot=input-group-control]]:text-sm",
  lg: "h-12 rounded-xl [&_[data-slot=input-group-control]]:text-base",
  xl: "h-14 rounded-xl [&_[data-slot=input-group-control]]:text-base",
};

/** InputOTP slot: a separate square cell (own border and radius, 4px gap to the next), not a joined strip. */
export const otpSlotSizeClasses: Record<FieldSize, string> = {
  xs: "border-[length:var(--border-hairline)] size-6 text-xs rounded-md first:rounded-l-md last:rounded-r-md not-last:mr-1",
  sm: "border-[length:var(--border-hairline)] size-8 text-sm rounded-lg first:rounded-l-lg last:rounded-r-lg not-last:mr-1",
  md: "border-[length:var(--border-hairline)] size-10 text-sm rounded-lg first:rounded-l-lg last:rounded-r-lg not-last:mr-1",
  lg: "border-[length:var(--border-hairline)] size-12 text-base rounded-xl first:rounded-l-xl last:rounded-r-xl not-last:mr-1",
  xl: "border-[length:var(--border-hairline)] size-14 text-base rounded-xl first:rounded-l-xl last:rounded-r-xl not-last:mr-1",
};

/** States of a single bordered element (input, textarea, select trigger, otp slot). */
export const fieldStates = [
  "transition-colors duration-150 border-border-field bg-field dark:bg-field border-[length:var(--border-hairline)]",
  "hover:not-aria-[invalid=true]:not-focus-visible:border-border-control-hover data-[state=hover]:border-border-control-hover",
  "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-[state=focus]:border-ring data-[state=focus]:ring-2 data-[state=focus]:ring-ring data-[state=focus]:ring-offset-2 data-[state=focus]:ring-offset-background",
  "aria-invalid:bg-field-invalid dark:aria-invalid:bg-field-invalid dark:aria-invalid:border-destructive aria-invalid:inset-ring-1 aria-invalid:inset-ring-destructive",
  // The ring is the focus indicator and nothing else: invalid at rest is border + fill only (shadcn adds a
  // red halo), and a focused invalid field gets shadcn's red ring (destructive/20, /40 in dark) over its red border.
  "aria-invalid:ring-0! aria-invalid:focus-visible:ring-2! aria-invalid:focus-visible:ring-destructive! aria-invalid:data-[state=focus]:ring-2! aria-invalid:data-[state=focus]:ring-destructive!",
].join(" ");

/** States of a group that owns the border (InputGroup): state comes from its children. */
export const groupStates = [
  "transition-colors duration-150 border-border-field bg-field dark:bg-field border-[length:var(--border-hairline)]",
  "hover:not-has-[[aria-invalid=true]]:not-focus-within:border-border-control-hover data-[state=hover]:border-border-control-hover",
  "has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:border-ring has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:ring-2 has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:ring-ring has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:ring-offset-2 has-[[data-slot=input-group-control]:focus-visible]:[&:not(:has([popover]_[data-slot=input-group-control]:focus-visible))]:ring-offset-background data-[state=focus]:border-ring data-[state=focus]:ring-2 data-[state=focus]:ring-ring data-[state=focus]:ring-offset-2 data-[state=focus]:ring-offset-background",
  "has-[[aria-invalid=true]]:bg-field-invalid dark:has-[[aria-invalid=true]]:bg-field-invalid has-[[aria-invalid=true]]:inset-ring-1 has-[[aria-invalid=true]]:inset-ring-destructive",
  // Same rule as fieldStates: no ring at rest, the red ring on focus.
  "has-[[aria-invalid=true]]:ring-0! has-[[aria-invalid=true]]:has-[:focus-visible]:ring-2! has-[[aria-invalid=true]]:has-[:focus-visible]:ring-destructive! has-[[aria-invalid=true]]:data-[state=focus]:ring-2! has-[[aria-invalid=true]]:data-[state=focus]:ring-destructive!",
].join(" ");

/**
 * Variants, as in the reference repo (default · filled · unstyled):
 *   filled    the faint ink fill and hairline border (for fields on a surface; was the default before outline)
 *   outline   the reference's "default": a control border (`border-control`, ≥3:1 on canvas and
 *             surface) and the same opaque fill as a surface (white in light), so it reads as a
 *             white field on the canvas and blends into a card
 *   unstyled  no fill and no border — for inline editing in a table cell or a heading. Keyboard
 *             focus still draws the ring, but the field has no visible boundary at rest (WCAG
 *             1.4.11), so only use it where the surrounding layout makes the field obvious.
 * They are appended after the states so tailwind-merge lets them win.
 */
export const FIELD_VARIANTS = ["filled", "outline", "unstyled"] as const;
export type FieldVariant = (typeof FIELD_VARIANTS)[number];

export const fieldVariantClasses: Record<FieldVariant, string> = {
  filled: "",
  outline: "border-border-control bg-bg-surface dark:bg-bg-surface",
  unstyled:
    "border-transparent bg-transparent dark:bg-transparent hover:not-aria-[invalid=true]:not-focus-visible:border-transparent data-[state=hover]:border-transparent",
};

export const groupVariantClasses: Record<FieldVariant, string> = {
  filled: "",
  outline: "border-border-control bg-bg-surface dark:bg-bg-surface",
  unstyled:
    "border-transparent bg-transparent dark:bg-transparent hover:not-has-[[aria-invalid=true]]:not-focus-within:border-transparent data-[state=hover]:border-transparent",
};
