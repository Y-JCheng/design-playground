"use client";

import type { ComponentProps } from "react";
import { ComboboxContent as ComboboxContentPrimitive } from "@/components/ui/combobox";
import { type DropdownWidth, dropdownWidthClasses } from "./dropdown-width";

/**
 * Combobox list panel: casts shadow-overlay (replaces shadcn's shadow-md). Use with Combobox, ComboboxItem… from components/ui.
 * `width`: the field's width (default; shadcn's extra 28px is dropped) or `content` for the longest option (see dropdown-width.ts).
 */
/**
 * The list anchors to the whole field, not to the bare <input> inside it (Base UI's default, which is
 * narrower than the field by its trigger button). Fields that own their anchor (MultiSelect's chips) pass `anchor`.
 */
const wholeField = () => document.querySelector<HTMLElement>('[data-slot="input-group"]:has([aria-expanded="true"])');

export function ComboboxContent({ className, width = "anchor", anchor = wholeField, ...props }: Omit<ComponentProps<typeof ComboboxContentPrimitive>, "className"> & { className?: string; width?: DropdownWidth }) {
  return <ComboboxContentPrimitive anchor={anchor} className={["shadow-overlay!", dropdownWidthClasses[width], className].filter(Boolean).join(" ")} {...props} />;
}
