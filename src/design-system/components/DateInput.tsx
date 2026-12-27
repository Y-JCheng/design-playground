"use client";

import { CalendarIcon } from "lucide-react";
import { useRef, useState } from "react";
import { InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Button } from "./Button";
import { Calendar } from "./Calendar";
import { DATE_FORMAT, DATE_INPUT_SIZES, type DateInputSize, dateButtonSize, disabledDays, formatDate, inRange, parseDate } from "./date-field";
import { DateFieldPopover, focusCalendar } from "./DateFieldPopover";
import type { FieldSize, FieldVariant } from "./field-states";
import { InputGroup } from "./InputGroup";

export { DATE_INPUT_SIZES };
export type { DateInputSize };

export type DateInputProps = {
  value?: Date | null;
  defaultValue?: Date | null;
  /** Fires with the new date, or `undefined` when the field is cleared. Invalid or out-of-range text does not fire. */
  onValueChange?: (date: Date | undefined) => void;
  /** Earliest / latest date that can be picked or typed. */
  min?: Date;
  max?: Date;
  placeholder?: string;
  /** sm 32 · md 40 (default) · lg 48 · xl 56px; no xs, it cannot hold a 24px button. */
  size?: DateInputSize;
  variant?: FieldVariant;
  disabled?: boolean;
  name?: string;
  "aria-label"?: string;
  "aria-invalid"?: boolean;
  className?: string;
};

/**
 * A date field. The calendar opens as soon as the input gets focus and you can still type a date as
 * YYYY/MM/DD: focus stays in the input. ArrowDown moves into the calendar (arrow keys move by day, Page
 * keys by month), Escape or leaving the field closes it, and the button opens it too. The field marks itself
 * invalid when the text is not a real date or falls outside `min` / `max`, and keeps what was typed.
 * For two dates use DateRangeInput; for a whole week, WeekInput.
 */
export function DateInput({
  value,
  defaultValue = null,
  onValueChange,
  min,
  max,
  placeholder = DATE_FORMAT.toUpperCase(),
  size = "md",
  variant = "outline",
  disabled,
  name,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
  className,
}: DateInputProps) {
  const controlled = value !== undefined;
  const [inner, setInner] = useState<Date | null>(defaultValue);
  const date = controlled ? value : inner;
  const [text, setText] = useState(formatDate(date));
  const [open, setOpen] = useState(false);
  const [bad, setBad] = useState(false);
  const group = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const skipOpen = useRef(false);

  const commit = (next: Date | undefined) => {
    if (!controlled) setInner(next ?? null);
    onValueChange?.(next);
    setText(formatDate(next));
    setBad(false);
  };
  const settle = () => {
    if (!text.trim()) return commit(undefined);
    const parsed = parseDate(text);
    if (parsed && inRange(parsed, min, max)) commit(parsed);
    else setBad(true);
  };
  const invalid = bad || ariaInvalid || undefined;
  /** Leaves the field's own controls (focus moves to the calendar, the button, or the panel). */
  const staysInside = (to: EventTarget | null) => to instanceof Node && (group.current?.contains(to) || popup.current?.contains(to));
  /** After picking with the keyboard the focused day disappears: put focus back in the input without reopening. */
  const returnFocus = () => {
    if (popup.current?.contains(document.activeElement)) {
      skipOpen.current = true;
      input.current?.focus();
    }
  };

  return (
    <>
      <InputGroup ref={group} size={size as FieldSize} variant={variant} className={className} aria-invalid={invalid} onBlur={(e) => !staysInside(e.relatedTarget) && setOpen(false)}>
        <InputGroupInput
          ref={input}
          value={text}
          name={name}
          disabled={disabled}
          placeholder={placeholder}
          aria-label={ariaLabel ?? "Date"}
          aria-invalid={invalid}
          inputMode="numeric"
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
      <DateFieldPopover label="Choose date" open={open && !disabled} onOpenChange={setOpen} anchorRef={group} popupRef={popup}>
        <Calendar
          mode="single"
          required // picking the selected day again keeps it (clear the text to clear the date)
          selected={date ?? undefined}
          defaultMonth={date ?? undefined}
          disabled={disabledDays(min, max)}
          onSelect={(d) => {
            commit(d);
            returnFocus();
            setOpen(false);
          }}
        />
      </DateFieldPopover>
    </>
  );
}
