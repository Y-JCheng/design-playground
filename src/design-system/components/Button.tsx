"use client";
import { cloneElement, isValidElement, type ComponentProps, type ReactElement } from "react";
import { Button as ButtonPrimitive, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { linkState, raised, rippleOrigin, stateLayer, water } from "./button-states";

/**
 * Our Button: shadcn's Button (variants, focus ring, Base UI `render`) with
 * the design-system size scale. Use this instead of `components/ui/button`.
 *
 *   size   height  radius  text           icon   WCAG 2.2 target size
 *   xs     24px    8px     12px caption   14px   AA (minimum) — dense tables only
 *   sm     32px    12px    14px body2     16px   AA — compact toolbars and dense forms
 *   md     40px    12px    14px body2     16px   AA — default, matches Input
 *   lg     48px    16px    16px body1     20px   AA + AAA (≥44px)
 *   xl     56px    16px    16px body1     20px   AA + AAA
 *
 * `iconOnly` makes the button square (width = height).
 *
 * Sizes are classes passed on top of shadcn's `default` size; tailwind-merge
 * (in its cn) drops the conflicting defaults. Text sizes use text-xs/sm/base,
 * which theme.css maps to caption/body2/body1: they must be classes
 * tailwind-merge knows as font sizes, or it drops the colour class instead.
 * Class names are written out in full so Tailwind can detect them.
 */
export const BUTTON_SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
export type ButtonSize = (typeof BUTTON_SIZES)[number];

/** Documented metrics of each size (px), for reference sheets. */
export const BUTTON_SIZE_SPECS: Record<ButtonSize, { height: number; radius: number; text: string; icon: number; use: string }> = {
  xs: { height: 24, radius: 8, text: "12px caption", icon: 14, use: "Dense tables, inline row actions" },
  sm: { height: 32, radius: 12, text: "14px body2", icon: 16, use: "Compact toolbars, dense forms" },
  md: { height: 40, radius: 12, text: "14px body2", icon: 16, use: "Default · forms, dialogs (matches Input)" },
  lg: { height: 48, radius: 16, text: "16px body1", icon: 20, use: "Touch layouts, empty-state CTAs" },
  xl: { height: 56, radius: 16, text: "16px body1", icon: 20, use: "Hero / marketing CTAs" },
};

/** Height, padding, gap, text, icon size and radius for each size. Shared with SentimentButton. */
export const buttonSizeClasses: Record<ButtonSize, string> = {
  xs: "h-6 gap-1 rounded-md px-2 text-xs has-data-[icon=inline-start]:pl-1.5 has-data-[icon=inline-end]:pr-1.5 [&_svg:not([class*='size-'])]:size-3.5",
  sm: "h-8 gap-1.5 rounded-lg px-3 text-sm has-data-[icon=inline-start]:pl-2.5 has-data-[icon=inline-end]:pr-2.5 [&_svg:not([class*='size-'])]:size-4",
  md: "h-10 gap-2 rounded-lg px-4 text-sm has-data-[icon=inline-start]:pl-3 has-data-[icon=inline-end]:pr-3 [&_svg:not([class*='size-'])]:size-4",
  lg: "h-12 gap-2 rounded-xl px-5 text-base has-data-[icon=inline-start]:pl-4 has-data-[icon=inline-end]:pr-4 [&_svg:not([class*='size-'])]:size-5",
  xl: "h-14 gap-2.5 rounded-xl px-6 text-base has-data-[icon=inline-start]:pl-5 has-data-[icon=inline-end]:pr-5 [&_svg:not([class*='size-'])]:size-5",
};

/** Square icon-only buttons: width = height, no horizontal padding. */
export const iconButtonSizeClasses: Record<ButtonSize, string> = {
  xs: "size-6 rounded-md px-0 [&_svg:not([class*='size-'])]:size-3.5",
  sm: "size-8 rounded-lg px-0 [&_svg:not([class*='size-'])]:size-4",
  md: "size-10 rounded-lg px-0 [&_svg:not([class*='size-'])]:size-4",
  lg: "size-12 rounded-xl px-0 [&_svg:not([class*='size-'])]:size-5",
  xl: "size-14 rounded-xl px-0 [&_svg:not([class*='size-'])]:size-5",
};

/**
 * Priority, with no bordered button (a border says "input" in this system):
 *   default      Primary    filled info blue, one per area
 *   secondary    Secondary  soft neutral fill
 *   ghost        Tertiary   no fill, a tint on hover: cancel, toolbars, icon buttons
 *   destructive  Critical   tinted red, for the trigger of a destructive action
 *   link         Link       text only
 * For the full intent × priority matrix (info, neutral, success, warning, critical, ai) use SentimentButton.
 */
export type ButtonVariant = "default" | "secondary" | "ghost" | "destructive" | "link";

export type ButtonProps = Omit<ComponentProps<typeof ButtonPrimitive>, "size" | "className" | "variant"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Square button holding only an icon. Give it an `aria-label`. */
  iconOnly?: boolean;
  className?: string;
  /**
   * Navigation, not an action: renders a real `<a href>` with the same look. Use it whenever the click goes
   * somewhere (another page, an anchor, a file); keep `<button>` (no `href`) for things that do something.
   * A router link works with `render={<Link />}`. `disabled` on a link drops the href and sets `aria-disabled`.
   */
  href?: string;
  target?: string;
  rel?: string;
};

// shadcn variants moved onto the state layer (button-states.ts). Each sets its
// resting fill in --btn-bg and overrides shadcn's own hover / dark: fills.
const variantStates = {
  default: "[--btn-bg:var(--primary)] [--btn-ink:var(--foreground)] " + raised,
  secondary: "[--btn-bg:var(--secondary)]",
  ghost: "dark:hover:bg-[color:var(--_bg)]",
  destructive:
    "[--btn-bg:var(--status-error-bg)] text-[color:var(--status-error-text)] dark:bg-[color:var(--_bg)] dark:hover:bg-[color:var(--_bg)]",
  link: linkState,
} as const;

export function Button({ size = "md", iconOnly = false, variant = "default", className, onPointerDown, href, target, rel, ...props }: ButtonProps) {
  const sizeClasses = iconOnly ? iconButtonSizeClasses[size] : buttonSizeClasses[size];
  const classes = [sizeClasses, stateLayer, variant === "link" ? "" : water, variantStates[variant], className].filter(Boolean).join(" ");
  if (href !== undefined) {
    // A link is an <a>, not Base UI's button with `render`: that would add role="button" and make Space
    // activate it, which a link must not do.
    const { render, nativeButton: _n, type: _t, disabled, children, ...rest } = props;
    void _n; void _t;
    const element = (isValidElement(render) ? render : <a />) as ReactElement<{ className?: string }>;
    return cloneElement(element, {
      "data-slot": "button",
      "data-size": size,
      ...rest,
      href: disabled ? undefined : href,
      target,
      rel: rel ?? (target === "_blank" ? "noopener noreferrer" : undefined),
      "aria-disabled": disabled || undefined,
      className: cn(buttonVariants({ variant, size: "default", className: [element.props.className, classes].filter(Boolean).join(" ") })),
      onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
        rippleOrigin(event);
        (onPointerDown as ((e: React.PointerEvent<HTMLElement>) => void) | undefined)?.(event);
      },
    } as never, children);
  }
  return (
    <ButtonPrimitive
      size="default"
      variant={variant}
      data-size={size}
      className={classes}
      onPointerDown={(event) => {
        rippleOrigin(event);
        onPointerDown?.(event);
      }}
      {...props}
    />
  );
}
