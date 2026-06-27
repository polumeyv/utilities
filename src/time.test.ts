import { describe, it, expect } from 'bun:test';
import { timeToMinutes, minutesToTime, isoToMinutes, formatDuration, formatServiceDuration } from './time';

describe('timeToMinutes', () => {
	it('parses HH:MM', () => expect(timeToMinutes('09:30')).toBe(570));
	it('parses midnight', () => expect(timeToMinutes('00:00')).toBe(0));
	it('parses end of day', () => expect(timeToMinutes('23:59')).toBe(1439));
	it('ignores seconds (Postgres HH:MM:SS rows)', () => expect(timeToMinutes('09:30:15')).toBe(570));
});

describe('minutesToTime', () => {
	it('zero-pads', () => expect(minutesToTime(570)).toBe('09:30'));
	it('renders midnight', () => expect(minutesToTime(0)).toBe('00:00'));
	it('wraps a full day to midnight', () => expect(minutesToTime(1440)).toBe('00:00'));
	it('wraps past midnight', () => expect(minutesToTime(1500)).toBe('01:00'));
	it('wraps negative values backward', () => expect(minutesToTime(-30)).toBe('23:30'));
});

describe('isoToMinutes (lenient legacy reader)', () => {
	it('parses the canonical form', () => expect(isoToMinutes('PT45M')).toBe(45));
	it('tolerates an hours component (legacy rows)', () => expect(isoToMinutes('PT1H30M')).toBe(90));
	it('tolerates hours-only', () => expect(isoToMinutes('PT2H')).toBe(120));
	it('degrades malformed input to 0', () => {
		expect(isoToMinutes('45')).toBe(0);
		expect(isoToMinutes('')).toBe(0);
		expect(isoToMinutes('P1DT45M')).toBe(0);
	});
});

describe('formatDuration (compact)', () => {
	it('minutes only', () => expect(formatDuration(45)).toBe('45m'));
	it('whole hour drops the minutes', () => expect(formatDuration(60)).toBe('1h'));
	it('hours and minutes', () => expect(formatDuration(90)).toBe('1h 30m'));
});

describe('formatServiceDuration (spelled out)', () => {
	it('minutes only', () => expect(formatServiceDuration('PT30M')).toBe('30 min'));
	it('one hour', () => expect(formatServiceDuration('PT60M')).toBe('1 hr'));
	it('hours and minutes', () => expect(formatServiceDuration('PT90M')).toBe('1 hr 30 min'));
});
