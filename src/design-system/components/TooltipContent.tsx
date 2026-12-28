"use client";

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";

export type TooltipContentProps = TooltipPrimitive.Popup.Props &
  Pick<TooltipPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">;

/**
 * Our tooltip: a glass bubble (non-interactive, so glass is allowed) with
 * text-primary, radius 8px (small floating box), and no arrow — a solid arrow
 * would break the glass. It appears and disappears without an animation, to go
 * with the zero-delay TooltipTrigger. Use with Tooltip / TooltipTrigger from components/ui.
 */
export function TooltipContent({ className, side = "top", sideOffset = 6, align = "center", alignOffset = 0, children, ...props }: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner align={align} alignOffset={alignOffset} side={side} sideOffset={sideOffset} className="isolate z-50">
        <TooltipPrimitive.Popup
          data-slot="tooltip-content"
          className={[
            "glass z-50 inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-1.5 rounded-md px-3 py-1.5 text-caption text-text-primary",
            "has-data-[slot=kbd]:pr-1.5",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        >
          {children}
        </TooltipPrimitive.Popup>
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}
