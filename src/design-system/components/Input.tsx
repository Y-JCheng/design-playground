import type { ComponentProps } from "react";
import { Input as InputPrimitive } from "@/components/ui/input";
import { type FieldSize, type FieldVariant, fieldVariantClasses, fieldSizeClasses, fieldStates } from "./field-states";

export type InputProps = Omit<ComponentProps<typeof InputPrimitive>, "size"> & {
  /** xs 24 · sm 32 · md 40 (default) · lg 48 · xl 56px. Replaces the native `size` attribute. */
  size?: FieldSize;
  /** outline (default: bordered, surface-coloured fill) · filled (faint ink fill) · unstyled (no chrome). */
  variant?: FieldVariant;
};

/** Our Input: shadcn's Input with the field size scale and states (see field-states.ts). */
export function Input({ size = "md", variant = "outline", className, ...props }: InputProps) {
  const classes = [fieldSizeClasses[size], fieldStates, fieldVariantClasses[variant], className].filter(Boolean).join(" ");
  return <InputPrimitive data-size={size} className={classes} {...props} />;
}
