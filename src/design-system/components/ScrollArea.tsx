"use client";

import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import { ScrollBar } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export type ScrollAreaVariant = "default" | "fade";
export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";

export type ScrollAreaProps = ScrollAreaPrimitive.Root.Props & {
  /** `fade`: the edges fade out while there is more to scroll to (default: plain). */
  variant?: ScrollAreaVariant;
  /** Which way it scrolls: sets the scrollbars and the fade direction. Default `vertical`. */
  orientation?: ScrollAreaOrientation;
};

const fadeClasses: Record<ScrollAreaOrientation, string> = {
  vertical: "scroll-fade-y",
  horizontal: "scroll-fade-x",
  both: "scroll-fade-both",
};

/**
 * Scrollable region. Give it a size (`h-48`, `max-h-80`) through `className`.
 *
 * `variant="fade"` fades the content to transparent at whichever edge still has more to scroll to
 * (a mask, so it works on any background: modal bodies, long lists, wide tables). The fade grows
 * in as you leave an edge and is gone at the end, so it never hides content you have reached.
 * Wraps shadcn's scroll area primitives so the viewport can carry the mask (tokens/scroll.css).
 */
export function ScrollArea({ className, children, variant = "default", orientation = "vertical", ...props }: ScrollAreaProps) {
  return (
    <ScrollAreaPrimitive.Root data-slot="scroll-area" data-variant={variant} className={cn("relative", className)} {...props}>
      <ScrollAreaPrimitive.Viewport
        data-slot="scroll-area-viewport"
        className={cn(
          "size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1",
          variant === "fade" && fadeClasses[orientation],
        )}
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      {orientation !== "horizontal" && <ScrollBar orientation="vertical" />}
      {orientation !== "vertical" && <ScrollBar orientation="horizontal" />}
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}
