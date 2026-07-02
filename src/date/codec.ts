/**
 * The `DateString` ↔ `@internationalized/date` boundary. Pickers (and the calendar engine behind them) speak
 * `DateValue`; the domain speaks the branded `YYYY-MM-DD` wire form. These are the only sanctioned conversions —
 * app code must not import `@internationalized/date` directly (CI: `check:date-boundary`).
 */
import { getLocalTimeZone, parseDate, today, type CalendarDate, type DateValue } from '@internationalized/date';
import { DateString } from './schemas';

export type { CalendarDate, DateValue };

/** Branded wire date → the calendar-date value the pickers take. */
export const toCalendarDate = (date: DateString): CalendarDate => parseDate(date);

/** Picker value → branded wire date. Day-granular by convention — a date-time value fails the brand. */
export const toDateString = (date: DateValue): DateString => DateString.make(date.toString());

/** Today as a picker value, in `tz` (defaults to the viewer's zone; pass the business zone where one rules). */
export const todayCalendarDate = (tz: string = getLocalTimeZone()): CalendarDate => today(tz);
