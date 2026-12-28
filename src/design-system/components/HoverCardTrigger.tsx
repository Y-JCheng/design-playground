"use client";

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";

/**
 * Our hover-card trigger: opens with no delay. Base UI waits 600ms to open and
 * 300ms to close by default. The close delay is kept short (100ms) rather than
 * zero so the pointer can cross the gap between trigger and card without the
 * card flickering shut. Pass `delay` / `closeDelay` to change either.
 */
export function HoverCardTrigger({ delay = 0, closeDelay = 100, ...props }: PreviewCardPrimitive.Trigger.Props) {
  return <PreviewCardPrimitive.Trigger data-slot="hover-card-trigger" delay={delay} closeDelay={closeDelay} {...props} />;
}
