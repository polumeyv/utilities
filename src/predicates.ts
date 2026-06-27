/**
 * Type predicates — the foundational guards, one home shared across every package. Zero dependencies.
 */

/** A non-empty narrowing for `string`. */
export const isString = (v: unknown): v is string => typeof v === 'string';

/** A real number (excludes `NaN`). */
export const isNumber = (v: unknown): v is number => typeof v === 'number' && !Number.isNaN(v);

export const isBoolean = (v: unknown): v is boolean => typeof v === 'boolean';

export const isFunction = (v: unknown): v is (...args: never[]) => unknown => typeof v === 'function';

export const isArray = Array.isArray as (v: unknown) => v is unknown[];

/** A non-null, non-array plain object. */
export const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Narrows away `null` and `undefined` (handy as an array `.filter` guard). */
export const isDefined = <T>(v: T | null | undefined): v is T => v != null;

export const isNullish = (v: unknown): v is null | undefined => v == null;
