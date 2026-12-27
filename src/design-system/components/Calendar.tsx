"use client";

import { format } from "date-fns";
import { type ComponentProps, useEffect, useRef } from "react";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Calendar as CalendarPrimitive, CalendarDayButton } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

export type CalendarProps = ComponentProps<typeof CalendarPrimitive>;

/**
 * shadcn's Calendar creates its `Root`, `Chevron` and `DayButton` components inline, so every re-render
 * of whatever holds the calendar gives them a new identity and React remounts the whole grid. That
 * throws away the focused day (a date field that settles its text on blur loses keyboard focus in the
 * calendar). These module-level copies keep one identity, so the grid survives re-renders.
 */
/**
 * The vendor day button focuses the day react-day-picker moves to, but never attaches its `ref` to the
 * button, so arrow-key navigation moved the highlight without moving focus. This one passes a ref.
 */
function StableDayButton(props: ComponentProps<typeof CalendarDayButton>) {
  const ref = useRef<HTMLButtonElement>(null);
  const focused = props.modifiers.focused;
  useEffect(() => {
    if (focused) ref.current?.focus();
  }, [focused]);
  return <CalendarDayButton {...({ ...props, ref } as ComponentProps<typeof CalendarDayButton>)} />;
}

const stableComponents: CalendarProps["components"] = {
  Root: ({ className, rootRef, ...props }) => <div data-slot="calendar" ref={rootRef} className={className} {...props} />,
  Chevron: ({ className, orientation, ...props }) => {
    const Icon = orientation === "left" ? ChevronLeftIcon : orientation === "right" ? ChevronRightIcon : ChevronDownIcon;
    return <Icon className={cn("size-4", className)} {...props} />;
  },
  DayButton: StableDayButton,
};

/**
 * Our month calendar (react-day-picker): 40px day cells (a comfortable target, well over the 24px AA
 * minimum), the selected day in the primary action colour with its label ≥4.5:1, today marked with a
 * soft tint, and no fill of its own so it sits on a Card or in a Popover. Pass `mode="single"`,
 * `"multiple"` or `"range"` with `selected` / `onSelect`; `disabled={{ before: date }}` greys out days.
 */
export function Calendar({ className, classNames, ...props }: CalendarProps) {
  return (
    <CalendarPrimitive
      className={cn("bg-transparent p-0 [--cell-radius:var(--radius-lg)] [--cell-size:--spacing(10)] text-body2", className)}
      components={stableComponents}
      // "Sunday, November 29, 2026": the visible "29" is in the name (the default says "29th", which fails Label in Name)
      labels={{ labelDayButton: (date, modifiers) => `${modifiers.today ? "Today, " : ""}${format(date, "EEEE, MMMM d, yyyy")}${modifiers.selected ? ", selected" : ""}`, ...props.labels }}
      classNames={{
        today: "rounded-(--cell-radius) bg-bg-subtle text-text-primary data-[selected=true]:rounded-(--cell-radius)",
        day: "group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none",
        ...classNames,
      }}
      {...props}
    />
  );
}
