"use client";

import { StarIcon, TagIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/design-system/components/Button";
import { Calendar } from "@/design-system/components/Calendar";
import { CHIP_COLORS, CHIP_SIZES, CHIP_SIZE_SPECS, Chip, ChipGroup } from "@/design-system/components/Chip";
import type { DateRange } from "@/design-system/components/date-field";
import { DATE_INPUT_SIZES, DateInput } from "@/design-system/components/DateInput";
import { DateRangeInput } from "@/design-system/components/DateRangeInput";
import { WeekInput } from "@/design-system/components/WeekInput";
import { FeedbackModal } from "@/design-system/components/FeedbackModal";
import { FIELD_VARIANTS } from "@/design-system/components/field-states";
import { NUMBER_INPUT_SIZES, NumberInput } from "@/design-system/components/NumberInput";
import { DemoSection, SizeGuide } from "../Demo";
import { BASIS_FIELD, BASIS_INTERACTIVE, CHIP_GUIDE, STEPPER_FIELD_GUIDE } from "../size-guidance";
import { Field } from "@/design-system/components/Label";

export function CalendarPanel() {
  const [day, setDay] = useState<Date | undefined>(new Date(2026, 11, 24));
  const [range, setRange] = useState<{ from?: Date; to?: Date } | undefined>({ from: new Date(2026, 11, 8), to: new Date(2026, 11, 12) });
  return (
    <>
      <DemoSection label="Single day" description="40px day cells, the selected day in the primary colour. Arrow keys move by day, Page keys by month.">
        <div className="w-fit rounded-xl bg-bg-surface p-4">
          <Calendar mode="single" selected={day} onSelect={setDay} defaultMonth={new Date(2026, 11, 1)} />
        </div>
      </DemoSection>
      <DemoSection label="Range">
        <div className="w-fit rounded-xl bg-bg-surface p-4">
          <Calendar mode="range" selected={range as never} onSelect={setRange as never} defaultMonth={new Date(2026, 11, 1)} />
        </div>
      </DemoSection>
    </>
  );
}

export function DateInputPanel() {
  const [date, setDate] = useState<Date | undefined>();
  return (
    <>
      <SizeGuide rows={STEPPER_FIELD_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Default" description="The calendar opens as soon as the field gets focus; you can still type YYYY/MM/DD (focus stays in the field). ArrowDown moves into the calendar, Escape closes it. Invalid text or a date outside min / max marks the field invalid and keeps what you typed.">
        <div className="flex flex-col items-start gap-2">
          <DateInput className="w-64" value={date} onValueChange={setDate} aria-label="Start date" />
          <span className="text-caption text-text-secondary">Value: {date ? date.toDateString() : "none"}</span>
        </div>
      </DemoSection>
      <DemoSection label="Min and max" description="Only 1 to 31 December 2026.">
        <DateInput className="w-64" min={new Date(2026, 11, 1)} max={new Date(2026, 11, 31)} defaultValue={new Date(2026, 11, 24)} aria-label="Delivery date" />
      </DemoSection>
      <DemoSection label="Sizes" description="sm 32 · md 40 (default) · lg 48 · xl 56px. No xs.">
        <div className="flex flex-col items-start gap-3">
          {DATE_INPUT_SIZES.map((s) => (
            <Field key={s} size={s} label={"Date " + s}>
              <DateInput key={s} size={s} className="w-64" aria-label={"Date " + s} />
            </Field>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Variants and states">
        <div className="flex flex-col items-start gap-3">
          {FIELD_VARIANTS.map((v) => (
            <Field key={v} label={"Date " + v}>
              <DateInput key={v} variant={v} className="w-64" aria-label={"Date " + v} />
            </Field>
          ))}
          <DateInput className="w-64" disabled aria-label="Disabled date" />
          <DateInput className="w-64" aria-invalid aria-label="Invalid date" defaultValue={new Date(2026, 11, 24)} />
        </div>
      </DemoSection>
    </>
  );
}

export function DateRangeInputPanel() {
  const [range, setRange] = useState<DateRange>({});
  return (
    <>
      <SizeGuide rows={STEPPER_FIELD_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Date range" description="Start and end fields with one two-month calendar. Focus either to open it; the first click sets the start and keeps the calendar open, the second sets the end and closes it. Typing works too.">
        <div className="flex flex-col items-start gap-2">
          <DateRangeInput className="w-96" value={range} onValueChange={setRange} aria-label="Report period" />
          <span className="text-caption text-text-secondary">
            {range.from ? range.from.toDateString() : "no start"} – {range.to ? range.to.toDateString() : "no end"}
          </span>
        </div>
      </DemoSection>
      <DemoSection label="Sizes" description="sm 32 · md 40 (default) · lg 48 · xl 56px. No xs.">
        <div className="flex flex-col items-start gap-3">
          {DATE_INPUT_SIZES.map((s) => (
            <Field key={s} size={s} label={"Period " + s}>
              <DateRangeInput key={s} size={s} className="w-96" aria-label={"Period " + s} />
            </Field>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Disabled and invalid">
        <div className="flex flex-col items-start gap-3">
          <DateRangeInput className="w-96" disabled aria-label="Disabled period" />
          <DateRangeInput className="w-96" aria-invalid defaultValue={{ from: new Date(2026, 11, 10) }} aria-label="Invalid period" />
        </div>
      </DemoSection>
    </>
  );
}

export function WeekInputPanel() {
  const [week, setWeek] = useState<DateRange | null>(null);
  return (
    <>
      <SizeGuide rows={STEPPER_FIELD_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Select by week" description="Click any day and its whole week is selected (Monday to Sunday). Type any date and it snaps to its week.">
        <div className="flex flex-col items-start gap-2">
          <WeekInput className="w-80" value={week} onValueChange={(w) => setWeek(w ?? null)} aria-label="Week" />
          <span className="text-caption text-text-secondary">{week?.from && week.to ? week.from.toDateString() + " – " + week.to.toDateString() : "no week"}</span>
        </div>
      </DemoSection>
      <DemoSection label="Weeks start on Sunday" description="weekStartsOn={0}">
        <WeekInput className="w-80" weekStartsOn={0} aria-label="Week from Sunday" />
      </DemoSection>
      <DemoSection label="Sizes" description="sm 32 · md 40 (default) · lg 48 · xl 56px. No xs.">
        <div className="flex flex-col items-start gap-3">
          {DATE_INPUT_SIZES.map((s) => (
            <Field key={s} size={s} label={"Week " + s}>
              <WeekInput key={s} size={s} className="w-80" aria-label={"Week " + s} />
            </Field>
          ))}
        </div>
      </DemoSection>
    </>
  );
}

export function NumberInputPanel() {
  const [qty, setQty] = useState<number | null>(3);
  return (
    <>
      <SizeGuide rows={STEPPER_FIELD_GUIDE} basis={BASIS_FIELD} />
      <DemoSection label="Default" description="− and + at the ends, arrow keys step (Shift = 10×), typing for anything else. Clamps to min / max.">
        <div className="flex flex-col items-start gap-2">
          <NumberInput className="w-48" value={qty} onValueChange={setQty} min={0} max={10} aria-label="Seats" />
          <span className="text-caption text-text-secondary">Value: {qty ?? "empty"}</span>
        </div>
      </DemoSection>
      <DemoSection label="Formats" description="Intl.NumberFormat options.">
        <div className="flex flex-wrap items-start gap-3">
          <NumberInput className="w-48" defaultValue={1200} step={100} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} aria-label="Budget" />
          <NumberInput className="w-48" defaultValue={0.15} step={0.01} min={0} max={1} format={{ style: "percent" }} aria-label="Discount" />
        </div>
      </DemoSection>
      <DemoSection label="Sizes" description="sm 32 · md 40 (default) · lg 48 · xl 56px. No xs.">
        <div className="flex flex-col items-start gap-3">
          {NUMBER_INPUT_SIZES.map((s) => (
            <Field key={s} size={s} label={"Number " + s}>
              <NumberInput key={s} size={s} className="w-48" defaultValue={2} aria-label={"Number " + s} />
            </Field>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Variants and states">
        <div className="flex flex-col items-start gap-3">
          {FIELD_VARIANTS.map((v) => (
            <Field key={v} label={"Number " + v}>
              <NumberInput key={v} variant={v} className="w-48" defaultValue={2} aria-label={"Number " + v} />
            </Field>
          ))}
          <NumberInput className="w-48" defaultValue={2} disabled aria-label="Disabled number" />
          <NumberInput className="w-48" defaultValue={-1} min={0} aria-invalid aria-label="Invalid number" />
        </div>
      </DemoSection>
    </>
  );
}

const TAGS = ["Design", "Billing", "Onboarding", "Reports"];

export function ChipPanel() {
  const [tags, setTags] = useState(TAGS);
  const [on, setOn] = useState<string[]>(["Billing"]);
  return (
    <>
      <SizeGuide rows={CHIP_GUIDE} basis={BASIS_INTERACTIVE + " A removable chip's × is the full chip height, so it is as large as the chip."} />
      <DemoSection label="Tags (static)" description="Tinted with the status pairs. Not interactive; a Badge reports status, a Chip is something you pick or remove.">
        <ChipGroup>
          {CHIP_COLORS.map((c) => (
            <Chip key={c} color={c} icon={TagIcon}>
              {c}
            </Chip>
          ))}
        </ChipGroup>
      </DemoSection>
      <DemoSection label="Removable" description="The × is its own button, the full height of the chip.">
        <ChipGroup aria-label="Selected tags">
          {tags.map((t) => (
            <Chip key={t} onRemove={() => setTags((x) => x.filter((y) => y !== t))}>
              {t}
            </Chip>
          ))}
          {tags.length === 0 && (
            <Button size="sm" variant="secondary" onClick={() => setTags(TAGS)}>
              Reset
            </Button>
          )}
        </ChipGroup>
      </DemoSection>
      <DemoSection label="Filter (selectable)" description="Bordered when off, tinted with a check when on; aria-pressed on the button.">
        <ChipGroup aria-label="Filter by topic">
          {TAGS.map((t) => (
            <Chip key={t} icon={StarIcon} selected={on.includes(t)} onSelectedChange={(v) => setOn((x) => (v ? [...x, t] : x.filter((y) => y !== t)))}>
              {t}
            </Chip>
          ))}
        </ChipGroup>
      </DemoSection>
      <DemoSection label="Sizes" description={CHIP_SIZES.map((s) => s + " " + CHIP_SIZE_SPECS[s].height).join(" · ") + "px. Default md. No xs."}>
        <div className="flex flex-wrap items-center gap-3">
          {CHIP_SIZES.map((s) => (
            <Chip key={s} size={s} onRemove={() => {}} removeLabel={"Remove " + s}>
              {s}
            </Chip>
          ))}
        </div>
      </DemoSection>
      <DemoSection label="Disabled">
        <ChipGroup>
          <Chip disabled onRemove={() => {}}>
            Locked
          </Chip>
          <Chip disabled selected={false} onSelectedChange={() => {}}>
            Unavailable
          </Chip>
        </ChipGroup>
      </DemoSection>
    </>
  );
}

export function FeedbackModalPanel() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState<string | null>(null);
  return (
    <DemoSection label="Ask for feedback" description="A dialog with an optional free-text field. Cancel is the quiet button, Send the one primary action; the text clears when it closes.">
      <div className="flex flex-col items-start gap-2">
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Give feedback
        </Button>
        {sent !== null && <span className="text-caption text-text-secondary">Sent: {sent || "(no details)"}</span>}
      </div>
      <FeedbackModal
        open={open}
        onOpenChange={setOpen}
        title="Why wasn't this useful?"
        message="Your answer helps us improve these insights."
        onSend={setSent}
      />
    </DemoSection>
  );
}
