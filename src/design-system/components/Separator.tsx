import type { ComponentProps } from "react";
import { Separator as SeparatorPrimitive } from "@/components/ui/separator";

const variants = {
  solid: "",
  // a dashed / dotted line is a 1px border instead of a fill
  dashed: "bg-transparent data-horizontal:border-t data-horizontal:border-dashed data-vertical:border-l data-vertical:border-dashed border-border",
  dotted: "bg-transparent data-horizontal:border-t data-horizontal:border-dotted data-vertical:border-l data-vertical:border-dotted border-border",
} as const;

export type SeparatorVariant = keyof typeof variants;

/** Our Separator: solid (default), dashed or dotted, as in the reference repo. Decorative dividers only (border-border). */
export function Separator({ variant = "solid", className, ...props }: Omit<ComponentProps<typeof SeparatorPrimitive>, "className"> & { variant?: SeparatorVariant; className?: string }) {
  return <SeparatorPrimitive data-variant={variant} className={[variants[variant], className].filter(Boolean).join(" ")} {...props} />;
}
