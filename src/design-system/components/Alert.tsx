import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { Alert as AlertPrimitive } from "@/components/ui/alert";

/**
 * Inline message. A tint of the status colour with its own text colour (the
 * same pairs as StatusBadge, ≥4.5:1) no border, and always raised (shadow-raised, tinted with the status colour); 16px radius
 * like any container. Status is carried by the icon and the words as well as the
 * colour. Use AlertTitle / AlertDescription from components/ui inside it.
 */
const alertStatus = cva("rounded-xl border-0 px-4 py-3 shadow-raised", {
  variants: {
    status: {
      info: "[--shadow-tint:var(--status-info-text)] bg-status-info-bg text-status-info-text *:data-[slot=alert-description]:text-status-info-text",
      success: "[--shadow-tint:var(--status-success-text)] bg-status-success-bg text-status-success-text *:data-[slot=alert-description]:text-status-success-text",
      warning: "[--shadow-tint:var(--status-warning-text)] bg-status-warning-bg text-status-warning-text *:data-[slot=alert-description]:text-status-warning-text",
      error: "[--shadow-tint:var(--status-error-text)] bg-status-error-bg text-status-error-text *:data-[slot=alert-description]:text-status-error-text",
    },
  },
  defaultVariants: { status: "info" },
});

export type AlertProps = Omit<ComponentProps<typeof AlertPrimitive>, "variant"> & VariantProps<typeof alertStatus>;

export function Alert({ status, className, ...props }: AlertProps) {
  return <AlertPrimitive data-status={status ?? "info"} className={[alertStatus({ status }), className].filter(Boolean).join(" ")} {...props} />;
}
