import * as S from 'effect/Schema';

/** Calendar date `YYYY-MM-DD`. Branded — build via `DateString.make` or the `@polumeyv/lib/public` date helpers, never a raw string. */
export const DateString = S.String.pipe(
	S.check(S.isPattern(/^\d{4}-\d{2}-\d{2}$/, { message: 'Invalid date (expected YYYY-MM-DD)' })),
	S.brand('DateString'),
);
export type DateString = typeof DateString.Type;

export const MonthString = S.String.pipe(S.check(S.isPattern(/^\d{4}-\d{2}$/, { message: 'Invalid month (expected YYYY-MM)' })));

/** Wall-clock date-time, no zone. */
export const DateTimeString = S.String.pipe(
	S.check(S.isPattern(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, { message: 'Invalid date-time (expected YYYY-MM-DDTHH:MM)' })),
);
