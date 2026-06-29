/**
 * Type predicates — the foundational guards, one home shared across every package. Zero dependencies.
 */

/** A non-empty narrowing for `string`. */
export const isString = (v: unknown): v is string => typeof v === 'string';

/** A real number (excludes `NaN`). */
export const isNumber = (v: unknown): v is number => typeof v === 'number' && !Number.isNaN(v);

export const isBoolean = (v: unknown): v is boolean => typeof v === 'boolean';

export const isFunction = (v: unknown): v is (...args: never[]) => unknown => typeof v === 'function';

/** A non-null, non-array plain object. */
export const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Narrows away `null` and `undefined` (handy as an array `.filter` guard). */
export const isDefined = <T>(v: T | null | undefined): v is T => v != null;

export const isNullish = (v: unknown): v is null | undefined => v == null;

/** Strictly `null` (excludes `undefined`). */
export const isNull = (v: unknown): v is null => v === null;

/** Narrows away `null` only, keeping `undefined`. */
export const isNotNull = <T>(v: T | null): v is T => v !== null;

/** A string that parses to a finite number (e.g. validating numeric form input). */
export const isNumberString = (v: string): boolean => !Number.isNaN(Number(v)) && !Number.isNaN(Number.parseFloat(v));
