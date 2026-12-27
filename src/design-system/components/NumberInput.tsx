"use client";

import { NumberField as NumberFieldPrimitive } from "@base-ui/react/number-field";
import { MinusIcon, PlusIcon } from "lucide-react";
import { InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Button, type ButtonSize } from "./Button";
import type { FieldSize, FieldVariant } from "./field-states";
import { InputGroup } from "./InputGroup";

export const NUMBER_INPUT_SIZES = ["sm", "md", "lg", "xl"] as const;
export type NumberInputSize = (typeof NUMBER_INPUT_SIZES)[number];

/** The step buttons sit inside the field with 4px around them: one Button size smaller than the field. */
const buttonSize: Record<NumberInputSize, ButtonSize> = { sm: "xs", md: "sm", lg: "md", xl: "lg" };

/**
 * shadcn's input group dims itself whenever any child is disabled. The − / + buttons are disabled at
 * min / max, which would dim the whole field and its number (2.4:1 text) as if the field were off. Undo
 * that unless the field itself is disabled.
 */
const limitNotDisabled: Record<FieldVariant, string> = {
  outline: "has-disabled:opacity-100! has-disabled:bg-bg-surface!",
  filled: "has-disabled:opacity-100! has-disabled:bg-field!",
  unstyled: "has-disabled:opacity-100! has-disabled:bg-transparent!",
};

export type NumberInputProps = {
  value?: number | null;
  defaultValue?: number;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  /** How much − and + (and the arrow keys) change the value. Shift+arrow moves 10×; Default 1. */
  step?: number;
  /** Intl.NumberFormat options: `{ style: "currency", currency: "USD" }`, `{ style: "percent" }`… */
  format?: Intl.NumberFormatOptions;
  placeholder?: string;
  /** sm 32 · md 40 (default) · lg 48 · xl 56px; no xs, it cannot hold a 24px button. */
  size?: NumberInputSize;
  variant?: FieldVariant;
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  "aria-label"?: string;
  "aria-invalid"?: boolean;
  className?: string;
};

/**
 * A number field with − and + buttons at the ends (a 24–48px target inside the field), the arrow keys
 * and Page keys for stepping, and typing for anything else. It clamps to `min` / `max` when you leave
 * the field, and formats with `format` (currency, percent, units). Use it where the number is small and
 * stepping makes sense (quantity, seats); for a big free-form number use a plain Input.
 */
export function NumberInput({
  size = "md",
  variant = "outline",
  className,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
  placeholder,
  ...props
}: NumberInputProps) {
  return (
    <NumberFieldPrimitive.Root {...props} render={<div />} className="w-full" data-slot="number-input">
      <NumberFieldPrimitive.Group render={<InputGroup size={size as FieldSize} variant={variant} className={[!props.disabled && limitNotDisabled[variant], className].filter(Boolean).join(" ")} aria-invalid={ariaInvalid || undefined} />}>
        <InputGroupAddon align="inline-start">
          <NumberFieldPrimitive.Decrement render={<Button variant="ghost" iconOnly size={buttonSize[size]} aria-label="Decrease" />}>
            <MinusIcon />
          </NumberFieldPrimitive.Decrement>
        </InputGroupAddon>
        <NumberFieldPrimitive.Input
          render={<InputGroupInput className="text-center tabular-nums" aria-label={ariaLabel ?? "Number"} aria-invalid={ariaInvalid || undefined} placeholder={placeholder} />}
        />
        <InputGroupAddon align="inline-end">
          <NumberFieldPrimitive.Increment render={<Button variant="ghost" iconOnly size={buttonSize[size]} aria-label="Increase" />}>
            <PlusIcon />
          </NumberFieldPrimitive.Increment>
        </InputGroupAddon>
      </NumberFieldPrimitive.Group>
    </NumberFieldPrimitive.Root>
  );
}
