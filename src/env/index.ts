/**
 * Environment flags, vendored from `esm-env` (MIT © Ben McCann) so this package owns them with no
 * runtime dependency.
 *
 * `BROWSER`, `DEV` and `NODE` resolve to a literal `true`/`false` at build time via the bundler's
 * export conditions (`browser` / `development` / `production` / `node`, declared in this package's
 * `exports` map), so guarded branches like `if (DEV) { … }` are dead-code-eliminated from production
 * bundles. When no condition is set (e.g. a plain Node process or test runner), each falls back to a
 * runtime environment sniff.
 */
export { default as BROWSER } from '@polumeyv/utilities/env/browser';
export { default as DEV } from '@polumeyv/utilities/env/development';
export { default as NODE } from '@polumeyv/utilities/env/node';
