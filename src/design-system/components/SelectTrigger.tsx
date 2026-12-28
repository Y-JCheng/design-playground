import type { ComponentProps } from "react";
import { SelectTrigger as SelectTriggerPrimitive } from "@/components/ui/select";
import { type FieldSize, type FieldVariant, fieldVariantClasses, fieldStates, selectSizeClasses } from "./field-states";

export type SelectTriggerProps = Omit<ComponentProps<typeof SelectTriggerPrimitive>, "size"> & {
  /** xs 24 · sm 32 · md 40 (default) · lg 48 · xl 56px. Same scale as Input and Button. */
  size?: FieldSize;
  /** outline (default: bordered, surface-coloured fill) · filled (faint ink fill) · unstyled (no chrome). */
  variant?: FieldVariant;
};

/** Our Select trigger: use with Select, SelectContent and SelectItem from components/ui. */
export function SelectTrigger({ size = "md", variant = "outline", className, ...props }: SelectTriggerProps) {
  const classes = [selectSizeClasses[size], fieldStates, fieldVariantClasses[variant], className].filter(Boolean).join(" ");
  return <SelectTriggerPrimitive size="default" data-field-size={size} className={classes} {...props} />;
}
