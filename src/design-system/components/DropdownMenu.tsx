"use client";

import type { ComponentProps } from "react";
import type * as React from "react";
import {
  DropdownMenuCheckboxItem as CheckboxItemPrimitive,
  DropdownMenuContent as ContentPrimitive,
  DropdownMenuSubContent as SubContentPrimitive,
  DropdownMenuItem as ItemPrimitive,
  DropdownMenuRadioItem as RadioItemPrimitive,
  DropdownMenuSubTrigger as SubTriggerPrimitive,
} from "@/components/ui/dropdown-menu";
import { menuRow } from "./menu-states";

type P<T extends React.JSXElementConstructor<any>> =  // eslint-disable-line @typescript-eslint/no-explicit-any
   Omit<ComponentProps<T>, "className"> & { className?: string };

const join = (...a: (string | undefined)[]) => a.filter(Boolean).join(" ");

/** Menu rows from components/ui with our row size, radius and hover / selected colours (see menu-states.ts). */
export function DropdownMenuItem({ className, ...props }: P<typeof ItemPrimitive>) {
  return <ItemPrimitive className={join(menuRow, className)} {...props} />;
}

export function DropdownMenuCheckboxItem({ className, ...props }: P<typeof CheckboxItemPrimitive>) {
  return <CheckboxItemPrimitive className={join(menuRow, "pr-8", className)} {...props} />;
}

export function DropdownMenuRadioItem({ className, ...props }: P<typeof RadioItemPrimitive>) {
  return <RadioItemPrimitive className={join(menuRow, "pr-8", className)} {...props} />;
}

export function DropdownMenuSubTrigger({ className, ...props }: P<typeof SubTriggerPrimitive>) {
  return <SubTriggerPrimitive className={join(menuRow, className)} {...props} />;
}

/** Floating panels cast shadow-overlay, tinted by the surface (replaces shadcn's shadow-md / shadow-lg). */
export function DropdownMenuContent({ className, ...props }: P<typeof ContentPrimitive>) {
  return <ContentPrimitive className={join("shadow-overlay!", className)} {...props} />;
}

export function DropdownMenuSubContent({ className, ...props }: P<typeof SubContentPrimitive>) {
  return <SubContentPrimitive className={join("shadow-overlay!", className)} {...props} />;
}
