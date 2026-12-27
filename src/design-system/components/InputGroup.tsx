import type { ComponentProps } from "react";
import { InputGroup as InputGroupPrimitive } from "@/components/ui/input-group";
import { type FieldSize, type FieldVariant, groupVariantClasses, groupSizeClasses, groupStates } from "./field-states";

export type InputGroupProps = ComponentProps<typeof InputGroupPrimitive> & {
  /** xs 24 · sm 32 · md 40 (default) · lg 48 · xl 56px. */
  size?: FieldSize;
  /** outline (default: bordered, surface-coloured fill) · filled (faint ink fill) · unstyled (no chrome). */
  variant?: FieldVariant;
};

/** Our InputGroup: use with InputGroupAddon / InputGroupInput / InputGroupButton from components/ui. */
export function InputGroup({ size = "md", variant = "outline", className, ...props }: InputGroupProps) {
  const classes = [groupSizeClasses[size], groupStates, groupVariantClasses[variant], className].filter(Boolean).join(" ");
  return <InputGroupPrimitive data-size={size} className={classes} {...props} />;
}
