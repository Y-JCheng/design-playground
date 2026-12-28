"use client";

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";

export type HoverCardContentProps = PreviewCardPrimitive.Popup.Props &
  Pick<PreviewCardPrimitive.Positioner.Props, "align" | "alignOffset" | "side" | "sideOffset">;

/**
 * Our hover card: glass, radius 12px (floating panel), padding 12px so the
 * nested radius rule holds. It appears instantly (no enter animation) to go with
 * the zero-delay HoverCardTrigger, and fades out quickly. Read-only preview content — no controls inside.
 * Use with HoverCard / HoverCardTrigger from components/ui.
 */
export function HoverCardContent({ className, side = "bottom", sideOffset = 6, align = "center", alignOffset = 4, ...props }: HoverCardContentProps) {
  return (
    <PreviewCardPrimitive.Portal data-slot="hover-card-portal">
      <PreviewCardPrimitive.Positioner align={align} alignOffset={alignOffset} side={side} sideOffset={sideOffset} className="isolate z-50">
        <PreviewCardPrimitive.Popup
          data-slot="hover-card-content"
          className={[
            "glass z-50 w-64 origin-(--transform-origin) rounded-lg p-3 text-body2 text-text-primary outline-hidden duration-100",
            "data-closed:animate-out data-closed:fade-out-0 data-closed:duration-100",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
      </PreviewCardPrimitive.Positioner>
    </PreviewCardPrimitive.Portal>
  );
}
