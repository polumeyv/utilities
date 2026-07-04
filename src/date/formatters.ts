/**
 * Date / instant presentation. Two things the signatures don't show: calendar dates (`YYYY-MM-DD`) are
 * UTC-pinned so the rendered day matches the input on any runtime; instants render in the business `tz`
 * (`formatInstant*`, `formatBookingDateTime`) or, with no business, the viewer's local zone (`formatLocal*`,
 * `formatUnix*`). Unix inputs are SECONDS (Stripe's wire form), not milliseconds.
 */

const formatters = new Map<string, Intl.DateTimeFormat>();

const optionKey = (options: Intl.DateTimeFormatOptions) =>
	Object.entries(options)
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([key, value]) => `${key}:${String(value)}`)
		.join('|');

const formatter = (locale: string, options: Intl.DateTimeFormatOptions) => {
	const key = `${locale}|${optionKey(options)}`;
	const cached = formatters.get(key);
	if (cached) return cached;
	const created = new Intl.DateTimeFormat(locale, options);
	formatters.set(key, created);
	return created;
};

const bookingDateTimeFormatter = (tz: string) =>
	formatter('en-US', {
		weekday: 'long',
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		hour: 'numeric',
		minute: '2-digit',
		timeZone: tz,
		timeZoneName: 'short',
	});

export const formatDateDisplay = (
	date: string,
	options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
	locale = 'en-US',
) => formatter(locale, { ...options, timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));

export const formatBookingDateTime = (date: Date, tz: string) => bookingDateTimeFormatter(tz).format(date);

export const formatUnixDate = (
	seconds: number,
	options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' },
): string => formatter('en-US', options).format(new Date(seconds * 1000));

export const formatInvoiceDate = (seconds: number): string =>
	formatUnixDate(seconds, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });

export const formatRenewalDate = (seconds: number | null): string | null =>
	seconds ? formatUnixDate(seconds, { month: 'long', day: 'numeric', year: 'numeric' }) : null;

export const formatLocalDate = (date: Date, options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }): string =>
	formatter('en-US', options).format(date);

export const formatInstantDate = (
	date: Date,
	tz: string,
	options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' },
): string => formatter('en-US', { ...options, timeZone: tz }).format(date);

export const formatInstantTime = (date: Date, tz: string, withZone = false): string =>
	formatter('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz, ...(withZone ? { timeZoneName: 'short' } : {}) }).format(date);
