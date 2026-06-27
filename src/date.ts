/**
 * Calendar-date and instant presentation. Pure: callers pass plain ISO date strings / `Date` instants and (for
 * instants) the business timezone.
 *
 * Wire conventions:
 * - Calendar dates are ISO `YYYY-MM-DD`; both the instant and the formatter are pinned to UTC so the rendered value
 *   matches the input on any runtime.
 * - Instants are real `Date`s rendered against the business `tz` they belong to.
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

/** A Stripe timestamp (unix seconds) → "Jun 27, 2026, 9:30 AM" in the viewer's zone. The single home for
 *  invoice/billing-row dates. */
export const formatInvoiceDate = (unixSeconds: number): string =>
	new Date(unixSeconds * 1000).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });

/** A booking `Date` instant rendered as a compact date in the business `tz` → "Jun 27" (default), or pass
 *  `{ month: 'short', day: 'numeric', year: 'numeric' }` for "Jun 27, 2026". Pins a real instant to the business
 *  zone so it reads the same on any device. The single home for appointment-instant dates. */
export const formatInstantDate = (date: Date, tz: string, options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }): string =>
	new Intl.DateTimeFormat('en-US', { ...options, timeZone: tz }).format(date);

/** A booking `Date` instant rendered as the time-of-day in the business `tz` → "9:30 AM"; pass `withZone` for the
 *  disclosing "9:30 AM EST" form. The single home for appointment-instant times. */
export const formatInstantTime = (date: Date, tz: string, withZone = false): string =>
	new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz, ...(withZone ? { timeZoneName: 'short' } : {}) }).format(date);
