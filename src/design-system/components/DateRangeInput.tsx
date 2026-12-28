"use client";

import { CalendarIcon } from "lucide-react";
import { useRef, useState } from "react";
import { InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Button } from "./Button";
import { Calendar } from "./Calendar";
import { type DateInputSize, type DateRange, dateButtonSize, disabledDays, formatDate, inRange, parseDate } from "./date-field";
import { DateFieldPopover, focusCalendar } from "./DateFieldPopover";
import type { FieldSize, FieldVariant } from "./field-states";
import { InputGroup } from "./InputGroup";

export type DateRangeInputProps = {
  value?: DateRange;
  defaultValue?: DateRange;
  /** Fires when either end changes. A half-picked range (only `from`) fires too. */
  onValueChange?: (range: DateRange) => void;
  min?: Date;
  max?: Date;
  /** sm 32 · md 40 (default) · lg 48 · xl 56px; no xs. */
  size?: DateInputSize;
  variant?: FieldVariant;
  disabled?: boolean;
  /** Names the pair of fields, e.g. "Report period"; the two inputs are "<label> start" and "<label> end". */
  "aria-label"?: string;
  "aria-invalid"?: boolean;
  className?: string;
};

/**
 * Two date fields (start – end) with one calendar of two months. The calendar opens when either input
 * gets focus and the dates can still be typed as YYYY/MM/DD; picking the start keeps the calendar open for the end, and
 * picking the end closes it. An end before the start, or a date outside `min` / `max`, marks that field
 * invalid and keeps what was typed. ArrowDown moves into the calendar, Escape closes it.
 */
export function DateRangeInput({
  value,
  defaultValue = {},
  onValueChange,
  min,
  max,
  size = "md",
  variant = "outline",
  disabled,
  "aria-label": label = "Date range",
  "aria-invalid": ariaInvalid,
  className,
}: DateRangeInputProps) {
  const controlled = value !== undefined;
  const [inner, setInner] = useState<DateRange>(defaultValue);
  const range = controlled ? value : inner;
  const [text, setText] = useState({ from: formatDate(range.from), to: formatDate(range.to) });
  const [bad, setBad] = useState({ from: false, to: false });
  const [open, setOpen] = useState(false);
  const group = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const fromInput = useRef<HTMLInputElement>(null);
  const toInput = useRef<HTMLInputElement>(null);
  const skipOpen = useRef(false);
  const skipSettle = useRef(false);

  const commit = (next: DateRange) => {
    if (!controlled) setInner(next);
    onValueChange?.(next);
    setText({ from: formatDate(next.from), to: formatDate(next.to) });
    setBad({ from: false, to: false });
  };
  const settle = () => {
    const from = text.from.trim() ? parseDate(text.from) : undefined;
    const to = text.to.trim() ? parseDate(text.to) : undefined;
    const badFrom = !!text.from.trim() && (!from || !inRange(from, min, max));
    const badTo = !!text.to.trim() && (!to || !inRange(to, min, max) || (!!from && to < from));
    if (badFrom || badTo) return setBad({ from: badFrom, to: badTo });
    commit({ from, to });
  };
  const staysInside = (to: EventTarget | null) => to instanceof Node && (group.current?.contains(to) || popup.current?.contains(to));
  const focusWithoutOpening = (el: HTMLInputElement | null) => {
    // moving focus on our own: the blur of the old input must not re-read its (stale) text
    skipSettle.current = true;
    skipOpen.current = true;
    el?.focus();
  };
  const onFocus = () => {
    if (skipOpen.current) skipOpen.current = false;
    else setOpen(true);
  };
  // the two inputs share their handlers; `data-which` says which one fired
  const whichOf = (el: HTMLElement) => (el.dataset.which === "to" ? "to" : "from");
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const which = whichOf(e.currentTarget);
      setText((t) => ({ ...t, [which]: e.target.value }));
      setBad((b) => ({ ...b, [which]: false }));
  };
  const onBlur = () => {
    if (skipSettle.current) skipSettle.current = false;
    else settle();
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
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
  };
  const shared = (which: "from" | "to") => ({
    "data-which": which,
    value: text[which],
    disabled,
    placeholder: "YYYY/MM/DD",
    inputMode: "numeric" as const,
    autoComplete: "off",
    "aria-label": `${label} ${which === "from" ? "start" : "end"}`,
    "aria-invalid": bad[which] || ariaInvalid || undefined,
    className: "w-0 min-w-0 flex-1",
  });

  return (
    <>
      <InputGroup ref={group} size={size as FieldSize} variant={variant} className={className} role="group" aria-label={label} onBlur={(e) => !staysInside(e.relatedTarget) && setOpen(false)}>
        <InputGroupInput ref={fromInput} {...shared("from")} onFocus={onFocus} onChange={onChange} onBlur={onBlur} onKeyDown={onKeyDown} />
        <span aria-hidden className="text-text-secondary">–</span>
        <InputGroupInput ref={toInput} {...shared("to")} onFocus={onFocus} onChange={onChange} onBlur={onBlur} onKeyDown={onKeyDown} />
        <InputGroupAddon align="inline-end">
          <Button variant="ghost" iconOnly size={dateButtonSize[size]} aria-label="Open calendar" aria-haspopup="dialog" aria-expanded={open} disabled={disabled} onClick={() => setOpen((o) => !o)}>
            <CalendarIcon />
          </Button>
        </InputGroupAddon>
      </InputGroup>
      <DateFieldPopover label="Choose dates" open={open && !disabled} onOpenChange={setOpen} anchorRef={group} popupRef={popup}>
        <Calendar
          mode="range"
          numberOfMonths={2}
          selected={range.from ? { from: range.from, to: range.to } : undefined}
          defaultMonth={range.from}
          disabled={disabledDays(min, max)}
          // The first click of a pair only sets the start (react-day-picker would make it a one-day range and
          // close); the second click sets the end, in either order.
          onSelect={(r, day) => {
            const starting = !range.from || !!range.to;
            if (starting) {
              commit({ from: day });
              return;
            }
            const a = r?.from ?? range.from!;
            const z = r?.to ?? day;
            commit(a <= z ? { from: a, to: z } : { from: z, to: a });
            if (popup.current?.contains(document.activeElement)) focusWithoutOpening(toInput.current);
            setOpen(false);
          }}
        />
      </DateFieldPopover>
    </>
  );
}
