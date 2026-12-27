import type { ComponentProps } from "react";
import { Skeleton as SkeletonPrimitive } from "@/components/ui/skeleton";

const shapes = {
  /** A line of text: pass a width and height, e.g. `h-4 w-48`. */
  text: "rounded-sm",
  /** A block such as an image or a card. */
  block: "rounded-lg",
  circle: "rounded-full",
} as const;

export type SkeletonProps = Omit<ComponentProps<"div">, "className"> & {
  shape?: keyof typeof shapes;
  className?: string;
};

/**
 * Our Skeleton: a faint ink tint (`bg-field`) that pulses; the pulse stops for
 * `prefers-reduced-motion`. It is decorative, so it is hidden from assistive
 * tech: mark the loading region `aria-busy="true"` instead.
 */
export function Skeleton({ shape = "block", className, ...props }: SkeletonProps) {
  return (
    <SkeletonPrimitive
      aria-hidden="true"
      className={["bg-field motion-reduce:animate-none", shapes[shape], className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
