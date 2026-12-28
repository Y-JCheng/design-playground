"use client";

import type { ComponentProps } from "react";
import { SelectContent as SelectContentPrimitive } from "@/components/ui/select";
import { type DropdownWidth, dropdownWidthClasses } from "./dropdown-width";

/**
 * Select list panel: casts shadow-overlay (replaces shadcn's shadow-md). Use with Select, SelectItem… from components/ui.
 * It opens right below the trigger (flips above only when there is no room), never over it: shadcn's
 * default (`alignItemWithTrigger`) lines the selected item up with the trigger and covers it.
 * It is aligned to the trigger's start edge (left in LTR) so a `content`-wide list grows away from it, not on both sides.
 * The panel has 4px padding, so options never touch its edge (shadcn's list has none); the options' 8px radius is the panel's 12px minus that padding.
 * `width`: the trigger's width (default) or `content` for the longest option (see dropdown-width.ts).
 */
export function SelectContent({
  className,
  alignItemWithTrigger = false,
  align = "start",
  width = "anchor",
  ...props
}: Omit<ComponentProps<typeof SelectContentPrimitive>, "className"> & { className?: string; width?: DropdownWidth }) {
  return (
    <SelectContentPrimitive
      alignItemWithTrigger={alignItemWithTrigger}
      align={align}
      className={["p-1", "shadow-overlay!", dropdownWidthClasses[width], className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
