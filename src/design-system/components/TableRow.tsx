import type { ComponentProps } from "react";
import { TableRow as TableRowPrimitive } from "@/components/ui/table";

/**
 * Table row: hover mixes a thin layer of ink into the row (the same --state-hover
 * as buttons and menu rows); a selected row (`data-state="selected"`) takes the
 * soft info tint and stays tinted on hover. Hairline divider between rows.
 */
export function TableRow({ className, ...props }: ComponentProps<typeof TableRowPrimitive>) {
  const classes = [
    "border-border-subtle [--_base:transparent] data-[state=selected]:[--_base:var(--selected-bg)] data-[state=selected]:text-selected-text",
    "bg-[color-mix(in_srgb,var(--_base),var(--foreground)_var(--_mix,0%))] hover:bg-[color-mix(in_srgb,var(--_base),var(--foreground)_var(--_mix,0%))] hover:[--_mix:var(--state-hover)]",
    "data-[state=selected]:bg-[color-mix(in_srgb,var(--_base),var(--foreground)_var(--_mix,0%))] has-aria-expanded:bg-[color-mix(in_srgb,var(--_base),var(--foreground)_var(--_mix,0%))] has-aria-expanded:[--_mix:var(--state-hover)]",
    className,
  ];
  return <TableRowPrimitive className={classes.filter(Boolean).join(" ")} {...props} />;
}
