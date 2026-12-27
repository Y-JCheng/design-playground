"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { CheckIcon, MinusIcon } from "lucide-react";
import { type SelectionSize, checkboxSizeClasses, checkboxStates } from "./selection-states";

export type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, "className"> & {
  /** xs 16 · sm 20 · md 24 (default) · lg 28 · xl 32px box. */
  size?: SelectionSize;
  className?: string;
};

/** Our Checkbox: sizes, hairline border, primary fill when checked. Supports `indeterminate`. */
export function Checkbox({ size = "md", className, ...props }: CheckboxProps) {
  const classes = [
    "peer group/checkbox relative flex shrink-0 items-center justify-center after:absolute after:-inset-x-2 after:-inset-y-1",
    checkboxSizeClasses[size],
    checkboxStates,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <CheckboxPrimitive.Root data-slot="checkbox" data-size={size} className={classes} {...props}>
      <CheckboxPrimitive.Indicator data-slot="checkbox-indicator" className="grid place-content-center text-current">
        <CheckIcon className="group-data-indeterminate/checkbox:hidden" />
        <MinusIcon className="hidden group-data-indeterminate/checkbox:block" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}
