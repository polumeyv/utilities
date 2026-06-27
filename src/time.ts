/**
 * Wall-clock time helpers + duration display over plain ISO 8601 "HH:MM" strings. Pure, zone-free minute math —
 * the brand-typed / Effect `Duration` arithmetic (addToTime, isoToDuration, …) stays in `@polumeyv/lib`.
 */

/** "HH:MM" (or "HH:MM:SS"; seconds ignored — the booking grid is whole minutes) → minutes since midnight. */
export const timeToMinutes = (time: string): number => {
	const [h = 0, m = 0] = time.split(':').map(Number);
	return h * 60 + m;
};

/** Minutes since midnight → "HH:MM", wrapping at midnight in either direction (1440 → "00:00", -30 → "23:30"). */
export const minutesToTime = (minutes: number): string => {
	const min = ((minutes % 1440) + 1440) % 1440;
	return `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
};

/** Lenient ISO-8601 duration → whole minutes, tolerating `H`/`S` components and degrading malformed input to 0. */
export const isoToMinutes = (iso: string): number => {
	const m = /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(iso);
	return m ? Number(m[1] ?? 0) * 60 + Number(m[2] ?? 0) + Math.round(Number(m[3] ?? 0) / 60) : 0;
};

/** ISO 8601 "HH:MM" wall-clock → a UTC instant on the epoch day, ready for the UTC formatter. */
const timeToDate = (time: string) => new Date(timeToMinutes(time) * 60_000);

const timeFormatter = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' });

/** ISO "HH:MM" → "9:30 AM". */
export const formatTimeDisplay = (time: string) => timeFormatter.format(timeToDate(time));

/** ISO "HH:MM" pair → "9:30 – 10:15 AM" (locale-aware range). */
export const formatTimeRange = (start: string, end: string) => timeFormatter.formatRange(timeToDate(start), timeToDate(end));

/** Whole minutes → compact "45m" / "1h" / "1h 30m" (the time-picker's terse style; for the spelled-out booking
 *  form use {@link formatServiceDuration}). */
export const formatDuration = (minutes: number): string => {
	if (minutes < 60) return `${minutes}m`;
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	return m > 0 ? `${h}h ${m}m` : `${h}h`;
};

/** A service length on the wire (`PT<minutes>M`) → "30 min" / "1 hr" / "1 hr 30 min" — the spelled-out booking
 *  style, distinct from the time-picker's compact "1h 30m". */
export const formatServiceDuration = (dur: string): string => {
	const minutes = isoToMinutes(dur);
	const hours = Math.floor(minutes / 60);
	const remainder = minutes % 60;
	if (hours === 0) return `${minutes} min`;
	return [hours === 1 ? '1 hr' : `${hours} hrs`, remainder > 0 ? `${remainder} min` : ''].filter(Boolean).join(' ');
};
