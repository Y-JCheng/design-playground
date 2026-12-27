import { format, isValid, parse } from "date-fns";
import type { ButtonSize } from "./Button";

/** Shared by DateInput, DateRangeInput and WeekInput. */
export const DATE_INPUT_SIZES = ["sm", "md", "lg", "xl"] as const;
export type DateInputSize = (typeof DATE_INPUT_SIZES)[number];

/** The calendar button sits inside the field with 4px around it: one Button size smaller than the field. */
export const dateButtonSize: Record<DateInputSize, ButtonSize> = { sm: "xs", md: "sm", lg: "md", xl: "lg" };

export const DATE_FORMAT = "yyyy/MM/dd";
export const formatDate = (d: Date | null | undefined) => (d ? format(d, DATE_FORMAT) : "");

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** A real date in YYYY/MM/DD (YYYY-MM-DD is accepted too, e.g. when pasted), or undefined. */
export function parseDate(text: string): Date | undefined {
  const d = parse(text.trim().replace(/-/g, "/"), DATE_FORMAT, new Date());
  return isValid(d) ? d : undefined;
}

export function inRange(d: Date, min?: Date, max?: Date) {
  return (!min || d >= startOfDay(min)) && (!max || d <= startOfDay(max));
}

/** react-day-picker `disabled` matchers for min / max. */
export const disabledDays = (min?: Date, max?: Date) => [...(min ? [{ before: min }] : []), ...(max ? [{ after: max }] : [])];

export type DateRange = { from?: Date; to?: Date };
