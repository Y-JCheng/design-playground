"use client";

import { InfoIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export type InfoTooltipProps = {
  /** The explanation. Keep it to a sentence or two; it is a glass tooltip, so no controls inside. */
  label: ReactNode;
  /** Accessible name of the icon button. Default "More information". */
  triggerLabel?: string;
  side?: "top" | "right" | "bottom" | "left";
  className?: string;
};

/**
 * A small info icon in the primary action colour (the same blue as a primary button), so it reads as something you can interact with; hovering tints its 24px target. It explains what a title, label or number means. It is a real button (focus it
 * with Tab, Escape closes) in a 24px target, the WCAG 2.2 AA minimum, around a 16px icon. The bubble is our regular glass Tooltip. Opens with no
 * delay, like every tooltip here. Put it right after the text it explains.
 */
export function InfoTooltip({ label, triggerLabel = "More information", side = "top", className }: InfoTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <button
            type="button"
            aria-label={triggerLabel}
            className={cn(
              "inline-flex size-6 shrink-0 items-center justify-center rounded-md text-action-primary-bg outline-none transition-colors hover:bg-status-info-bg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              className,
            )}
          />
        }
      >
        <InfoIcon className="size-4" />
      </TooltipTrigger>
      <TooltipContent side={side}>{label}</TooltipContent>
    </Tooltip>
  );
}
