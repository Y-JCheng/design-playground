"use client";

import { XIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { DrawerClose, DrawerContent as DrawerContentPrimitive } from "@/components/ui/drawer";
import { Button } from "./Button";

/**
 * Our drawer: an opaque panel (not glass, it holds controls) on the surface
 * colour, no border, floating on `shadow-overlay`, container radius (16px) on
 * the free corners. Use with Drawer, DrawerHeader, DrawerTitle… from components/ui.
 * It always has a close button (X, `aria-label="Close"`) in its upper right corner, so a drawer can be
 * dismissed without the swipe gesture or a footer button; there is no opt-out. The header keeps clear of it.
 */
/**
 * Size drives the width of a left / right drawer and the maximum height of a top / bottom one
 * (as in the reference repo). The side comes from `swipeDirection` on Drawer (down · up · left · right).
 *
 *   size   left / right   top / bottom (max height)
 *   xs     20rem          30dvh
 *   sm     24rem          40dvh
 *   md     28rem          50dvh   (default)
 *   lg     36rem          65dvh
 *   xl     48rem          80dvh
 */
const sizes = {
  xs: "data-[swipe-axis=x]:sm:[--drawer-content-width:20rem] data-[swipe-axis=y]:[--drawer-content-max-height:30dvh]",
  sm: "data-[swipe-axis=x]:sm:[--drawer-content-width:24rem] data-[swipe-axis=y]:[--drawer-content-max-height:40dvh]",
  md: "data-[swipe-axis=x]:sm:[--drawer-content-width:28rem] data-[swipe-axis=y]:[--drawer-content-max-height:50dvh]",
  lg: "data-[swipe-axis=x]:sm:[--drawer-content-width:36rem] data-[swipe-axis=y]:[--drawer-content-max-height:65dvh]",
  xl: "data-[swipe-axis=x]:sm:[--drawer-content-width:48rem] data-[swipe-axis=y]:[--drawer-content-max-height:80dvh]",
} as const;
export type DrawerSize = keyof typeof sizes;

export function DrawerContent({ size = "md", className, children, ...props }: Omit<ComponentProps<typeof DrawerContentPrimitive>, "className"> & { size?: DrawerSize; className?: string }) {
  return (
    <DrawerContentPrimitive
      data-drawer-size={size}
      className={[sizes[size], 
        "border-0! bg-bg-surface! [&_[data-slot=drawer-header]]:pr-10 text-text-primary shadow-overlay! [--drawer-bleed-background:var(--bg-surface)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
      <DrawerClose render={<Button variant="ghost" iconOnly size="sm" aria-label="Close" className="absolute top-3 right-3 z-10" />}>
        <XIcon />
      </DrawerClose>
    </DrawerContentPrimitive>
  );
}
