"use client";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { useRadioGroupInvalid } from "./RadioGroup";
import { type SelectionSize, radioSizeClasses, radioStates } from "./selection-states";

export type RadioGroupItemProps = Omit<RadioPrimitive.Root.Props, "className"> & {
  /** xs 16 · sm 20 · md 24 (default) · lg 28 · xl 32px. */
  size?: SelectionSize;
  className?: string;
};

/** Our radio: use inside RadioGroup from design-system/components/RadioGroup (set `aria-invalid` on the group). */
export function RadioGroupItem({ size = "md", className, ...props }: RadioGroupItemProps) {
  const invalid = useRadioGroupInvalid();
  const classes = [
    "peer group/radio relative flex shrink-0 items-center justify-center rounded-full after:absolute after:-inset-x-2 after:-inset-y-1",
    radioSizeClasses[size],
    radioStates,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <RadioPrimitive.Root data-slot="radio-group-item" data-size={size} data-invalid={invalid || undefined} className={classes} {...props}>
      <RadioPrimitive.Indicator data-slot="radio-group-indicator" className="flex items-center justify-center">
        <span className="block rounded-full bg-primary-foreground" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  );
}
