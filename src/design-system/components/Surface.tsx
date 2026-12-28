import type { ComponentProps } from "react";

/**
 * SURFACE — what things sit on.
 *
 *   level     fill        edge                 shadow          radius  for
 *   canvas    bg-canvas   –                    –               –       the page itself
 *   surface   bg-surface  –                    –               16px    cards, panels, sections — the home of fields
 *   raised    bg-surface  –                    shadow-raised   16px    a card that lifts off the page (hover, drag, featured)
 *   inset     bg-subtle   –                    –               12px    a well inside a surface: code, previews, grouped read-only rows
 *
 * Floating layers (menu, popover) are opaque surfaces with shadow-overlay; dialog,
 * tooltip, hover card and toast use glass instead (see tokens/glass.css).
 *
 * Rules
 *  - Put fields on `surface` (or raised). Their borders are tuned for 3:1 against bg-surface; on
 *    bare light canvas or on `inset` (bg-subtle) a field border is only ~2.8:1, so do not place
 *    fields directly on those. Dark canvas is fine.
 *  - Nested corner = outer radius − padding, never below 4px: `inset` (12px) fits a 16px surface
 *    with ≥4px of padding, and anything with ≥16px of padding may use any smaller radius.
 *  - No borders on surfaces, cards or alerts: they are told apart from the canvas by fill alone, and raised adds shadow.
 *  - Depth comes from fill first, shadow second: at most one shadowed surface per view region.
 *  - Components carry no outer margin; the parent spaces its children with gap.
 */
export const SURFACE_LEVELS = ["canvas", "surface", "raised", "inset"] as const;
export type SurfaceLevel = (typeof SURFACE_LEVELS)[number];

export const surfaceLevelClasses: Record<SurfaceLevel, string> = {
  canvas: "bg-bg-canvas",
  surface: "rounded-xl bg-bg-surface",
  raised: "rounded-xl bg-bg-surface shadow-raised",
  inset: "rounded-lg bg-bg-subtle",
};

export const SURFACE_PADDING = ["none", "sm", "md", "lg"] as const;
export type SurfacePadding = (typeof SURFACE_PADDING)[number];

export const surfacePaddingClasses: Record<SurfacePadding, string> = {
  none: "",
  sm: "p-3",
  md: "p-4",
  lg: "p-6",
};

export type SurfaceProps = ComponentProps<"div"> & {
  level?: SurfaceLevel;
  /** none 0 · sm 12 · md 16 (default) · lg 24px. */
  padding?: SurfacePadding;
};

export function Surface({ level = "surface", padding = "md", className, ...props }: SurfaceProps) {
  const classes = [surfaceLevelClasses[level], surfacePaddingClasses[padding], "text-text-primary", className].filter(Boolean).join(" ");
  return <div data-slot="surface" data-level={level} className={classes} {...props} />;
}
