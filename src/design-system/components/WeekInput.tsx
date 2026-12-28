"use client";

import { endOfWeek, startOfWeek } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useRef, useState } from "react";
import { InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Button } from "./Button";
import { Calendar } from "./Calendar";
import { type DateInputSize, type DateRange, dateButtonSize, disabledDays, formatDate, inRange, parseDate } from "./date-field";
import { DateFieldPopover, focusCalendar } from "./DateFieldPopover";
import type { FieldSize, FieldVariant } from "./field-states";
import { InputGroup } from "./InputGroup";

export type WeekInputProps = {
  /** The chosen week: `from` is its first day, `to` its last. */
  value?: DateRange | null;
  defaultValue?: DateRange | null;
  onValueChange?: (week: Required<DateRange> | undefined) => void;
  /** First day of the week: 1 Monday (default), 0 Sunday, 6 Saturday. */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  min?: Date;
  max?: Date;
  /** sm 32 · md 40 (default) · lg 48 · xl 56px; no xs. */
  size?: DateInputSize;
  variant?: FieldVariant;
  disabled?: boolean;
  "aria-label"?: string;
  "aria-invalid"?: boolean;
  className?: string;
};

/** The whole week is one primary bar (no grey middle), and hovering or keyboard-focusing any day previews its whole week. */
const WEEK_CLASSES = {
  range_start: "rounded-r-none! rounded-l-(--cell-radius)! bg-primary",
  range_middle: "rounded-none! bg-primary **:data-[range-middle=true]:bg-transparent **:data-[range-middle=true]:text-primary-foreground",
  range_end: "rounded-l-none! rounded-r-(--cell-radius)! bg-primary",
  today: "rounded-(--cell-radius) bg-bg-subtle text-text-primary data-[selected=true]:bg-primary",
};
const HOVER_CLASSES = {
  hoverStart: "rounded-r-none! rounded-l-(--cell-radius)!",
  hoverEnd: "rounded-l-none! rounded-r-(--cell-radius)!",
  hoverWeek: "rounded-none! not-data-[selected=true]:bg-status-info-bg **:hover:bg-transparent",
};

const DATE = /\d{4}[/-]\d{2}[/-]\d{2}/;

/**
 * Picks a whole week: click any day and its week (7 days, from `weekStartsOn`) is selected. The field
 * shows it as "2026/12/21 – 2026/12/27". Same behaviour as DateInput: the calendar opens on focus, you can
 * still type (any date in the week, or the whole "start – end" text; the first date is used and snapped to
 * its week), ArrowDown moves into the calendar, Escape closes it.
 */
export function WeekInput({
  value,
  defaultValue = null,
  onValueChange,
  weekStartsOn = 1,
  min,
  max,
  size = "md",
  variant = "outline",
  disabled,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
  className,
}: WeekInputProps) {
  const controlled = value !== undefined;
  const [inner, setInner] = useState<DateRange | null>(defaultValue);
  const week = controlled ? value : inner;
  const show = (w: DateRange | null | undefined) => (w?.from && w.to ? `${formatDate(w.from)} – ${formatDate(w.to)}` : "");
  const [text, setText] = useState(show(week));
  const [open, setOpen] = useState(false);
  const [bad, setBad] = useState(false);
  const [preview, setPreview] = useState<Date | null>(null);
  const group = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const skipOpen = useRef(false);

  const weekOf = (d: Date) => ({ from: startOfWeek(d, { weekStartsOn }), to: endOfWeek(d, { weekStartsOn }) });
  const commit = (next: Required<DateRange> | undefined) => {
    if (!controlled) setInner(next ?? null);
    onValueChange?.(next);
    setText(show(next));
    setBad(false);
  };
  const settle = () => {
    if (!text.trim()) return commit(undefined);
    const d = parseDate(DATE.exec(text)?.[0] ?? "");
    if (d && inRange(d, min, max)) commit(weekOf(d));
    else setBad(true);
  };
  const staysInside = (to: EventTarget | null) => to instanceof Node && (group.current?.contains(to) || popup.current?.contains(to));
  const invalid = bad || ariaInvalid || undefined;

  return (
    <>
      <InputGroup ref={group} size={size as FieldSize} variant={variant} className={className} aria-invalid={invalid} onBlur={(e) => !staysInside(e.relatedTarget) && setOpen(false)}>
        <InputGroupInput
          ref={input}
          value={text}
          disabled={disabled}
          placeholder="Pick a week"
          aria-label={ariaLabel ?? "Week"}
          aria-invalid={invalid}
          autoComplete="off"
          onFocus={() => {
            if (skipOpen.current) skipOpen.current = false;
            else setOpen(true);
          }}
          onChange={(e) => {
            setText(e.target.value);
            setBad(false);
          }}
          onBlur={settle}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              settle();
              setOpen(false);
            }
            if (e.key === "Escape") setOpen(false);
            if (e.key === "ArrowDown") {
              e.preventDefault();
              if (open) focusCalendar(popup.current);
              else setOpen(true);
            }
          }}
        />
        <InputGroupAddon align="inline-end">
          <Button variant="ghost" iconOnly size={dateButtonSize[size]} aria-label="Open calendar" aria-haspopup="dialog" aria-expanded={open} disabled={disabled} onClick={() => setOpen((o) => !o)}>
            <CalendarIcon />
          </Button>
        </InputGroupAddon>
      </InputGroup>
      <DateFieldPopover label="Choose week" open={open && !disabled} onOpenChange={setOpen} anchorRef={group} popupRef={popup}>
        <Calendar
          mode="range"
          weekStartsOn={weekStartsOn}
          selected={week?.from && week.to ? { from: week.from, to: week.to } : undefined}
          defaultMonth={week?.from}
          disabled={disabledDays(min, max)}
          classNames={WEEK_CLASSES}
          modifiers={preview ? { hoverWeek: weekOf(preview), hoverStart: preview && startOfWeek(preview, { weekStartsOn }), hoverEnd: preview && endOfWeek(preview, { weekStartsOn }) } : undefined}
          modifiersClassNames={HOVER_CLASSES}
          onDayMouseEnter={(d) => setPreview(d)}
          onDayMouseLeave={() => setPreview(null)}
          onDayFocus={(d) => setPreview(d)}
          onDayBlur={() => setPreview(null)}
          // every click picks that day's whole week; the range mode only draws the highlight
          onDayClick={(d) => {
            commit(weekOf(d));
            if (popup.current?.contains(document.activeElement)) {
              skipOpen.current = true;
              input.current?.focus();
            }
            setOpen(false);
          }}
        />
      </DateFieldPopover>
    </>
  );
}
