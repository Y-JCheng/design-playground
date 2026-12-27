import type { ComponentProps } from "react";
import { InputOTPSlot as InputOTPSlotPrimitive } from "@/components/ui/input-otp";
import { type FieldSize, type FieldVariant, fieldStates, fieldVariantClasses, otpSlotSizeClasses } from "./field-states";

export type InputOTPSlotProps = ComponentProps<typeof InputOTPSlotPrimitive> & {
  /** xs 24 · sm 32 · md 40 (default) · lg 48 · xl 56px square. */
  size?: FieldSize;
  /** outline (default: bordered, surface-coloured fill) · filled (faint ink fill) · unstyled (no chrome). */
  variant?: FieldVariant;
};

/** Our OTP slot: use with InputOTP, InputOTPGroup and InputOTPSeparator from components/ui. */
export function InputOTPSlot({ size = "md", variant = "outline", className, ...props }: InputOTPSlotProps) {
  const classes = [otpSlotSizeClasses[size], fieldStates.replace(" border-[length:var(--border-hairline)]", ""), fieldVariantClasses[variant], "data-[active=true]:aria-invalid:ring-3! data-[active=true]:aria-invalid:ring-destructive/20! dark:data-[active=true]:aria-invalid:ring-destructive/40!", className].filter(Boolean).join(" ");
  return <InputOTPSlotPrimitive data-size={size} className={classes} {...props} />;
}
