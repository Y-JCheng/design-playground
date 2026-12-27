"use client";

import type { ComponentProps } from "react";
import { Progress as ProgressPrimitive } from "@/components/ui/progress";

const sizes = {
  xs: "[&_[data-slot=progress-track]]:h-1",
  sm: "[&_[data-slot=progress-track]]:h-1.5",
  md: "[&_[data-slot=progress-track]]:h-2",
  lg: "[&_[data-slot=progress-track]]:h-3",
  xl: "[&_[data-slot=progress-track]]:h-4",
} as const;

/** The bar colour: the status text colours are ≥3:1 on the track in both themes (WCAG 1.4.11). */
const statuses = {
  info: "[&_[data-slot=progress-indicator]]:bg-primary",
  success: "[&_[data-slot=progress-indicator]]:bg-status-success-text",
  warning: "[&_[data-slot=progress-indicator]]:bg-status-warning-text",
  error: "[&_[data-slot=progress-indicator]]:bg-status-error-text",
} as const;

export type ProgressProps = Omit<ComponentProps<typeof ProgressPrimitive>, "className"> & {
  className?: string;
  /** Track height: xs 4 · sm 6 · md 8 (default) · lg 12 · xl 16px. */
  size?: keyof typeof sizes;
  /** Bar colour. Default `info`, like the primary action. */
  status?: keyof typeof statuses;
};

/** Our Progress: a tinted track (`bg-field`) with a status-coloured bar. Use ProgressLabel / ProgressValue from components/ui inside. */
export function Progress({ size = "md", status = "info", className, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive
      data-status={status}
      className={[
        sizes[size],
        statuses[status],
        "[&_[data-slot=progress-track]]:bg-field [&_[data-slot=progress-track]]:rounded-full",
        "[&_[data-slot=progress-indicator]]:rounded-full motion-reduce:[&_[data-slot=progress-indicator]]:transition-none",
        "text-body2 text-text-primary",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  );
}
