"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import type { ReactNode, RefObject } from "react";

/**
 * The calendar panel of a date field. Unlike a normal Popover it is anchored to the whole field (not a
 * trigger button) and it never takes focus: the field opens it when an input gets focus and focus stays
 * in the input, so people can keep typing. Pressing a mouse button on the panel doesn't blur the input
 * either. Pointer presses inside the field are not "outside" presses, so clicking back into the field
 * doesn't close it. Escape and a press elsewhere close it.
 * Opaque with `shadow-overlay`, like every popover: it holds controls.
 */
export function DateFieldPopover({
  label,
  open,
  onOpenChange,
  anchorRef,
  popupRef,
  children,
}: {
  /** The accessible name of the dialog, e.g. "Choose date". */
  label: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The field the panel belongs to. */
  anchorRef: RefObject<HTMLElement | null>;
  popupRef?: RefObject<HTMLDivElement | null>;
  children: ReactNode;
}) {
  return (
    <PopoverPrimitive.Root
      open={open}
      onOpenChange={(next, details) => {
        if (!next && details.reason === "outside-press" && anchorRef.current?.contains(details.event.target as Node)) return;
        onOpenChange(next);
      }}
    >
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner anchor={anchorRef} align="start" side="bottom" sideOffset={6} className="isolate z-50">
          <PopoverPrimitive.Popup
            ref={popupRef}
            data-slot="date-field-popup"
            aria-label={label}
            initialFocus={false}
            finalFocus={false}
            onMouseDown={(e) => e.preventDefault()}
            className="z-50 w-fit origin-(--transform-origin) rounded-lg bg-popover p-3 text-body2 text-popover-foreground shadow-overlay! outline-hidden duration-100 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
          >
            {children}
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

/** Moves focus from the field into the calendar: the selected day, else today, else the day the grid would tab to. */
export function focusCalendar(popup: HTMLElement | null) {
  const grid = popup?.querySelector('[role="grid"]');
  const day =
    grid?.querySelector<HTMLElement>('td[aria-selected="true"] button, button[aria-selected="true"]') ??
    grid?.querySelector<HTMLElement>('td[data-today="true"] button, button[data-today="true"]') ??
    grid?.querySelector<HTMLElement>('button[tabindex="0"]') ??
    grid?.querySelector<HTMLElement>("button:not([disabled])");
  day?.focus();
}
