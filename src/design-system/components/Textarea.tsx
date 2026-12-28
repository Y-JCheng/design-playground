import type { ComponentProps } from "react";
import { Textarea as TextareaPrimitive } from "@/components/ui/textarea";
import { type FieldSize, type FieldVariant, fieldVariantClasses, fieldStates, textareaSizeClasses } from "./field-states";

export type TextareaProps = ComponentProps<typeof TextareaPrimitive> & {
  /** Sets the minimum height (xs 48 · sm 64 · md 80 · lg 96 · xl 112px); it grows with its content. */
  size?: FieldSize;
  /** outline (default: bordered, surface-coloured fill) · filled (faint ink fill) · unstyled (no chrome). */
  variant?: FieldVariant;
};

/** Our Textarea: shadcn's Textarea with the field size scale and states (see field-states.ts). */
export function Textarea({ size = "md", variant = "outline", className, ...props }: TextareaProps) {
  const classes = [textareaSizeClasses[size], fieldStates, fieldVariantClasses[variant], className].filter(Boolean).join(" ");
  return <TextareaPrimitive data-size={size} className={classes} {...props} />;
}
