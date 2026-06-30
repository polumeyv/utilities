/**
 * A function that does nothing. Use as a default callback or to satisfy a
 * required handler slot without allocating a fresh `() => {}` at each call site.
 */
export const noop = (): void => {};
