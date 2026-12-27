"use client";

import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";

/**
 * Our tooltip trigger: opens and closes with no delay. Base UI's own default is
 * 600ms to open (shadcn's TooltipProvider sets 0, but nothing mounts it here),
 * so the delay is set on the trigger itself and works without a provider.
 * Pass `delay` to bring a wait back, e.g. for dense toolbars.
 */
export function TooltipTrigger({ delay = 0, closeDelay = 0, ...props }: TooltipPrimitive.Trigger.Props) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" delay={delay} closeDelay={closeDelay} {...props} />;
}
