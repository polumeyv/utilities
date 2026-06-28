/**
 * Resolve a value that may be wrapped in a getter function. Zero dependencies.
 */
import { isFunction } from './predicates';

export type Getter<T> = () => T;
export type MaybeGetter<T> = T | Getter<T>;

/** Calls `value` when it's a getter, otherwise returns it as-is. */
export const get = <T>(value: MaybeGetter<T>): T => (isFunction(value) ? value() : value);
