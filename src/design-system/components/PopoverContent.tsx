"use client";

import type { ComponentProps } from "react";
import { PopoverContent as PopoverContentPrimitive } from "@/components/ui/popover";

/**
 * Our popover panel: radius 12px (floating panel), padding 12px, body2 text.
 * Floats with shadow-overlay (replaces shadcn's shadow-md). Opaque on purpose — popovers hold controls, so glass is not used here.
 */
export function PopoverContent({ className, ...props }: Omit<ComponentProps<typeof PopoverContentPrimitive>, "className"> & { className?: string }) {
  return <PopoverContentPrimitive className={["gap-3 p-3 text-body2 shadow-overlay!", className].filter(Boolean).join(" ")} {...props} />;
}
