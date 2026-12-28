import type { ComponentProps } from "react";
import { Kbd as KbdPrimitive } from "@/components/ui/kbd";

const sizes = {
  xs: "h-4 min-w-4 px-1 text-[0.625rem]",
  sm: "h-5 min-w-5 px-1 text-xs",
  md: "h-6 min-w-6 px-1.5 text-sm",
  lg: "h-7 min-w-7 px-2 text-sm",
  xl: "h-8 min-w-8 px-2 text-base",
} as const;

export type KbdSize = keyof typeof sizes;

/** Our Kbd: height 16 · 20 · 24 (default) · 28 · 32px, the same scale as Badge and Checkbox. Use KbdGroup from components/ui to combine keys. */
export function Kbd({ size = "md", className, ...props }: Omit<ComponentProps<typeof KbdPrimitive>, "className"> & { size?: KbdSize; className?: string }) {
  return <KbdPrimitive data-size={size} className={[sizes[size], "text-text-secondary", className].filter(Boolean).join(" ")} {...props} />;
}
