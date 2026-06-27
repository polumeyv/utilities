/**
 * Calendar-date and instant presentation. Pure: callers pass plain ISO date strings / `Date` instants and (for
 * instants) the business timezone.
 *
 * Wire conventions:
 * - Calendar dates are ISO `YYYY-MM-DD`; both the instant and the formatter are pinned to UTC so the rendered value
 *   matches the input on any runtime.
 * - Instants tied to a business are real `Date`s rendered against that business's `tz` (`formatInstant*`).
 * - Instants with no business (Stripe billing timestamps, row `created_at`) render in the *viewer's* local zone via
 *   `formatUnixDate` (unix seconds) / `formatLocalDate` (a `Date`).
 */

/** ISO "YYYY-MM-DD" → "Monday, January 1, 2024" (UTC-pinned both sides so the rendered date matches the input).
 *  Pass `options` to change the parts, e.g. `{ month: 'long', day: 'numeric', year: 'numeric' }` to drop the weekday. */
export const formatDateDisplay = (
	date: string,
	options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
) => new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));

/** A `Date` instant rendered in the business `tz` → "Monday, January 1, 2024 at 9:30 AM EST". */
const bookingDateTimeFormatter = (tz: string) =>
	new Intl.DateTimeFormat('en-US', {
		weekday: 'long',
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		hour: 'numeric',
		minute: '2-digit',
		timeZone: tz,
		timeZoneName: 'short',
	});

/** A booking instant (the slot's start) + business `tz` → "Monday, January 1, 2024 at 9:30 AM EST". */
export const formatBookingDateTime = (date: Date, tz: string) => bookingDateTimeFormatter(tz).format(date);

/** Viewer-local: a unix-SECONDS timestamp (Stripe's wire form) → date. Default "Jun 27, 2026"; pass `options`
 *  for other parts (e.g. add `hour`/`minute` for a full timestamp, or `month: 'long'`). The single home for
 *  rendering a unix timestamp — `formatInvoiceDate` / `formatRenewalDate` are named presets over it. */
export const formatUnixDate = (
	seconds: number,
	options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' },
): string => new Intl.DateTimeFormat('en-US', options).format(new Date(seconds * 1000));

/** A Stripe invoice/billing timestamp (unix seconds) → "Jun 27, 2026, 9:30 AM". */
export const formatInvoiceDate = (seconds: number): string =>
	formatUnixDate(seconds, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });

/** A Stripe `current_period_end` (unix seconds) → renewal date "June 27, 2026", or `null` when there's no subscription. */
export const formatRenewalDate = (seconds: number | null): string | null =>
	seconds ? formatUnixDate(seconds, { month: 'long', day: 'numeric', year: 'numeric' }) : null;

/** Viewer-local: a `Date` instant → date. Default "Jun 27"; pass `options` to add the year or time parts. (For an
 *  instant pinned to a business timezone use {@link formatInstantDate}.) */
export const formatLocalDate = (date: Date, options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }): string =>
	new Intl.DateTimeFormat('en-US', options).format(date);

/** A booking `Date` instant rendered as a compact date in the business `tz` → "Jun 27" (default), or pass
 *  `{ month: 'short', day: 'numeric', year: 'numeric' }` for "Jun 27, 2026". Pins a real instant to the business
 *  zone so it reads the same on any device. The single home for appointment-instant dates. */
export const formatInstantDate = (date: Date, tz: string, options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }): string =>
	new Intl.DateTimeFormat('en-US', { ...options, timeZone: tz }).format(date);

/** A booking `Date` instant rendered as the time-of-day in the business `tz` → "9:30 AM"; pass `withZone` for the
 *  disclosing "9:30 AM EST" form. The single home for appointment-instant times. */
export const formatInstantTime = (date: Date, tz: string, withZone = false): string =>
	new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz, ...(withZone ? { timeZoneName: 'short' } : {}) }).format(date);
