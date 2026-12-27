"use client";

import type { ComponentProps } from "react";
import { TabsList as TabsListPrimitive, TabsTrigger as TabsTriggerPrimitive } from "@/components/ui/tabs";
import { type FieldSize } from "./field-states";

/** Line style only: no tray and no fill. The list is as tall as its triggers (a Button of the same size). */
const listSize: Record<FieldSize, string> = {
  xs: "group-data-horizontal/tabs:h-6",
  sm: "group-data-horizontal/tabs:h-8",
  md: "group-data-horizontal/tabs:h-10",
  lg: "group-data-horizontal/tabs:h-12",
  xl: "group-data-horizontal/tabs:h-14",
};

const triggerSize: Record<FieldSize, string> = {
  xs: "h-6 rounded-md px-2 text-xs",
  sm: "h-8 rounded-lg px-3 text-sm",
  md: "h-10 rounded-lg px-4 text-sm",
  lg: "h-12 rounded-xl px-5 text-base",
  xl: "h-14 rounded-xl px-6 text-base",
};

export type TabsListProps = Omit<ComponentProps<typeof TabsListPrimitive>, "variant"> & {
  /** Size of the triggers (a Button of the same size): xs 24 · sm 32 · md 40 (default) · lg 48 · xl 56px. */
  size?: FieldSize;
};

export function TabsList({ size = "md", className, ...props }: TabsListProps) {
  return <TabsListPrimitive variant="line" data-size={size} className={["p-0", listSize[size], className].filter(Boolean).join(" ")} {...props} />;
}

/** Selected tab: primary text with a primary underline; idle tabs are secondary text. */
const selected = [
  "text-muted-foreground dark:text-muted-foreground hover:text-foreground dark:hover:text-foreground",
  "group-data-[variant=line]/tabs-list:data-active:text-foreground after:bg-primary",
  "focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
].join(" ");

export type TabsTriggerProps = ComponentProps<typeof TabsTriggerPrimitive> & { size?: FieldSize };

export function TabsTrigger({ size = "md", className, ...props }: TabsTriggerProps) {
  return <TabsTriggerPrimitive className={[triggerSize[size], selected, className].filter(Boolean).join(" ")} {...props} />;
}
