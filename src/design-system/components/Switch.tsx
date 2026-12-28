"use client";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { type SelectionSize, selectionStates, switchSizeClasses } from "./selection-states";

export type SwitchProps = Omit<SwitchPrimitive.Root.Props, "className"> & {
  /** Track height xs 16 · sm 20 · md 24 (default) · lg 28 · xl 32px. */
  size?: SelectionSize;
  className?: string;
};

/** Our Switch: outlined track (≥3:1), thumb in the secondary text colour, primary track when on. */
export function Switch({ size = "md", className, ...props }: SwitchProps) {
  const s = switchSizeClasses[size];
  const classes = [
    "peer group/switch relative inline-flex shrink-0 items-center rounded-full p-0.5 after:absolute after:-inset-x-2 after:-inset-y-1",
    s.root,
    selectionStates,
    className,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <SwitchPrimitive.Root data-slot="switch" data-size={size} className={classes} {...props}>
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={`pointer-events-none block rounded-full bg-muted-foreground transition-transform duration-150 data-checked:bg-primary-foreground ${s.thumb}`}
      />
    </SwitchPrimitive.Root>
  );
}
