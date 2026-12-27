"use client";

import { createContext, useContext, type ComponentProps } from "react";
import {
  Accordion as AccordionPrimitive,
  AccordionContent as AccordionContentPrimitive,
  AccordionItem as AccordionItemPrimitive,
  AccordionTrigger as AccordionTriggerPrimitive,
} from "@/components/ui/accordion";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type P<T extends React.JSXElementConstructor<any>> = Omit<ComponentProps<T>, "className"> & { className?: string };

/**
 * Two variants, as in the reference repo:
 *   default   — a minimal anchor-style toggle: no divider, no hover fill, chevron on the left,
 *               link-coloured label (the info blue, like a text Button). Rows are 24px tall (WCAG 2.5.8).
 *   separated — every item is its own surface card (16px radius, no border) with the Button state layer
 *               (--state-hover / --state-pressed) on hover, clipped to the radius, chevron on the right. Place on canvas.
 */
export type AccordionVariant = "default" | "separated";

const VariantContext = createContext<AccordionVariant>("default");

export type AccordionProps = P<typeof AccordionPrimitive> & { variant?: AccordionVariant };

export function Accordion({ variant = "default", className, ...props }: AccordionProps) {
  return (
    <VariantContext.Provider value={variant}>
      <AccordionPrimitive data-variant={variant} className={["gap-2", className].filter(Boolean).join(" ")} {...props} />
    </VariantContext.Provider>
  );
}

export function AccordionItem({ className, ...props }: P<typeof AccordionItemPrimitive>) {
  const variant = useContext(VariantContext);
  return (
    <AccordionItemPrimitive
      className={["not-last:border-b-0", variant === "separated" && "overflow-hidden rounded-xl bg-bg-surface", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}

const focus =
  "focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const triggerStyles: Record<AccordionVariant, string> = {
  default: [
    "min-h-6 flex-row-reverse items-center justify-end gap-0 rounded-sm px-0 py-0 text-body2 font-medium text-status-info-text hover:underline",
    "**:data-[slot=accordion-trigger-icon]:mr-1 **:data-[slot=accordion-trigger-icon]:ml-0 **:data-[slot=accordion-trigger-icon]:text-status-info-text",
  ].join(" "),
  separated: [
    "min-h-12 items-center rounded-xl focus-visible:ring-inset focus-visible:ring-offset-0 px-4 py-3 text-body1 font-medium text-text-primary hover:no-underline",
    // the same state layer as Button and menu rows: the foreground mixed into the card's own fill
    "[--_base:var(--bg-surface)] bg-[color-mix(in_srgb,var(--_base),var(--foreground)_var(--_mix,0%))] transition-colors duration-100",
    "hover:[--_mix:var(--state-hover)] active:[--_mix:var(--state-pressed)] data-[state=hover]:[--_mix:var(--state-hover)] data-[state=pressed]:[--_mix:var(--state-pressed)]",
    "**:data-[slot=accordion-trigger-icon]:text-text-secondary",
  ].join(" "),
};

export function AccordionTrigger({ className, ...props }: P<typeof AccordionTriggerPrimitive>) {
  const variant = useContext(VariantContext);
  return <AccordionTriggerPrimitive className={[triggerStyles[variant], focus, className].filter(Boolean).join(" ")} {...props} />;
}

const contentStyles: Record<AccordionVariant, string> = {
  // aligned with the label: 16px chevron + 4px margin
  default: "pt-1 pb-0 pl-5 text-body2 text-text-primary",
  separated: "px-4 pb-4 text-body2 text-text-secondary",
};

export function AccordionContent({ className, ...props }: P<typeof AccordionContentPrimitive>) {
  const variant = useContext(VariantContext);
  return <AccordionContentPrimitive className={[contentStyles[variant], className].filter(Boolean).join(" ")} {...props} />;
}
