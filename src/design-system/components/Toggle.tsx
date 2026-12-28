"use client";

import { createContext, useContext, useState, type ComponentProps } from "react";
import { Toggle as TogglePrimitive } from "@/components/ui/toggle";
import {
  ToggleGroup as ToggleGroupPrimitive,
  ToggleGroupItem as ToggleGroupItemPrimitive,
} from "@/components/ui/toggle-group";
import { type ButtonSize, buttonSizeClasses, iconButtonSizeClasses } from "./Button";
import { stateLayer } from "./button-states";

/**
 * Toggle colours follow the primary (= info) Button:
 *   not pressed  → the subtle button: info-coloured label, no fill, a tint of its own ink on hover
 *   pressed      → the filled primary button: `--action-primary-bg` fill, background-coloured label, raised,
 *                  and the stronger filled hover / pressed layer (the same tokens as Button, not the darker
 *                  --status-info-text, which is for text on tints)
 * so the two states read as the two ends of the same button family.
 */
const colours = [
  stateLayer,
  "text-status-info-text hover:text-status-info-text",
  // shadcn's own pressed / hover fills and label colours lose to ours
  "aria-pressed:bg-[color:var(--_bg)] data-[state=on]:bg-[color:var(--_bg)]",
  "aria-pressed:[--btn-bg:var(--action-primary-bg)] aria-pressed:[--btn-ink:var(--foreground)] aria-pressed:text-primary-foreground aria-pressed:hover:text-primary-foreground",
  "aria-pressed:[--state-hover:var(--state-hover-filled)] aria-pressed:[--state-pressed:var(--state-pressed-filled)]",
  "aria-pressed:[--shadow-tint:var(--action-primary-bg)] aria-pressed:shadow-control aria-pressed:hover:shadow-control-hover aria-pressed:active:shadow-none",
  "focus-visible:border-transparent",
].join(" ");

type Extra = {
  /** xs 24 · sm 32 · md 40 (default) · lg 48 · xl 56px — same scale and radius as Button. */
  size?: ButtonSize;
  /** Square, holding only an icon. Give it an `aria-label`. */
  iconOnly?: boolean;
};

export type ToggleProps = Omit<ComponentProps<typeof TogglePrimitive>, "size"> & Extra;

export function Toggle({ size = "md", iconOnly, className, ...props }: ToggleProps) {
  const sizing = iconOnly ? iconButtonSizeClasses[size] : buttonSizeClasses[size];
  return <TogglePrimitive size="default" data-size={size} className={[sizing, colours, className].filter(Boolean).join(" ")} {...props} />;
}

// ---------------------------------------------------------------- group

/**
 * The tray is the same height and radius as every other control of its size (a Button, an Input),
 * so it sits level with them. Its items are one Button size smaller, inset by 4px padding:
 *   tray  = Button height and radius (32/40/48/56px, radius 12/12/16/16px)
 *   item  = tray − 8px (24/32/40/48px), radius = tray radius − 4px (outer = inner + padding)
 *   gap   = 4px between items
 *
 *   size   tray   item   tray radius   item radius
 *   sm     32     24     12            8
 *   md     40     32     12            8
 *   lg     48     40     16            12
 *   xl     56     48     16            12
 * There is no xs: its items would be 16px, below the WCAG 2.2 minimum target size (24px).
 */
export const TOGGLE_GROUP_SIZES = ["sm", "md", "lg", "xl"] as const;
export type ToggleGroupSize = (typeof TOGGLE_GROUP_SIZES)[number];

const trayClasses: Record<ToggleGroupSize, string> = {
  sm: "h-8 rounded-lg",
  md: "h-10 rounded-lg",
  lg: "h-12 rounded-xl",
  xl: "h-14 rounded-xl",
};

/** The Button size an item takes its height, padding and text from, and its radius override. */
const itemSize: Record<ToggleGroupSize, { size: ButtonSize; radius: string }> = {
  sm: { size: "xs", radius: "rounded-md" },
  md: { size: "sm", radius: "rounded-md" },
  lg: { size: "md", radius: "rounded-lg" },
  xl: { size: "lg", radius: "rounded-lg" },
};

const SizeContext = createContext<ToggleGroupSize>("sm");

export type ToggleGroupProps = Omit<ComponentProps<typeof ToggleGroupPrimitive>, "size" | "variant" | "spacing"> & {
  /** The tray's height, like a Button: sm 32 · md 40 (default) · lg 48 · xl 56px. Items are 8px shorter. */
  size?: ToggleGroupSize;
};

/**
 * Our ToggleGroup: a tinted tray (bg-field, visible on canvas and surface) as tall as a Button of its size, holding smaller items. Use ToggleGroupItem from this file.
 *
 * A group that is not `multiple` behaves like a RadioGroup: one item is always pressed, and pressing the
 * pressed item does nothing (it cannot be turned off). Give it a `defaultValue` (or `value`) so one starts
 * pressed. A `multiple` group is a set of independent toggles and may be empty.
 */
export function ToggleGroup({ size = "md", className, children, multiple, value, defaultValue, onValueChange, ...props }: ToggleGroupProps) {
  const [inner, setInner] = useState<readonly string[] | undefined>(defaultValue);
  const current = multiple ? value : (value ?? inner);
  return (
    <ToggleGroupPrimitive
      size="default"
      variant="default"
      spacing={1}
      multiple={multiple}
      value={multiple ? value : (current ?? [])}
      defaultValue={multiple ? defaultValue : undefined}
      onValueChange={(next, details) => {
        if (!multiple) {
          if (next.length === 0) return; // single select: the pressed item cannot be pressed off
          setInner(next);
        }
        onValueChange?.(next, details);
      }}
      data-button-size={size}
      className={["items-center bg-field p-1", trayClasses[size], className].filter(Boolean).join(" ")}
      {...props}
    >
      <SizeContext.Provider value={size}>{children}</SizeContext.Provider>
    </ToggleGroupPrimitive>
  );
}

export type ToggleGroupItemProps = Omit<ComponentProps<typeof ToggleGroupItemPrimitive>, "size" | "variant"> & {
  /** Square, holding only an icon. Give it an `aria-label`. */
  iconOnly?: boolean;
};

/** Item of our ToggleGroup: takes its size from the group. */
export function ToggleGroupItem({ iconOnly, className, ...props }: ToggleGroupItemProps) {
  const group = useContext(SizeContext);
  const { size, radius } = itemSize[group];
  const sizing = iconOnly ? iconButtonSizeClasses[size] : buttonSizeClasses[size];
  const classes = ["min-w-0", sizing, radius, colours, className].filter(Boolean).join(" ");
  return <ToggleGroupItemPrimitive size="default" data-size={size} className={classes} {...props} />;
}
