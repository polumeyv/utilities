# @polumeyv/utilities

Shared TypeScript utilities across every `@polumeyv` package: type predicates, DOM guards,
environment flags, display formatters, and Effect Schema primitives.

Published as source — the `exports` map points straight at `.ts` files, so your bundler compiles them
with the rest of your app and there is no build step here.

Most of the package is dependency-free, but it is not dependency-free as a whole: `./date` reaches for
`@internationalized/date`, and `./date` and `./schema-primitives` reach for `effect`. Both are declared
as **optional** peers, so installing this package pulls nothing transitive and you only supply a peer
if you import the subpath that needs it.

```bash
bun add @polumeyv/utilities
```

## Entry points

Each subpath is independent.

| Import | Contents | Peer dependency |
| --- | --- | --- |
| `@polumeyv/utilities` | `isString`, `isNumber`, `isObject`, `isFunction`, `noop`, `formatUSD`, `formatPhone`, wall-clock time helpers | — |
| `@polumeyv/utilities/dom` | `isElement`, `isHTMLElement`, `isIOS`, `isSelectableInput`, … | — |
| `@polumeyv/utilities/env` | `BROWSER`, `DEV`, `NODE` | — |
| `@polumeyv/utilities/date/formatters` | `formatDateDisplay`, `formatInstantDate`, `formatUnixDate`, … | — |
| `@polumeyv/utilities/date` | the above, plus the `@internationalized/date` codec and Effect schemas | `@internationalized/date`, `effect` |
| `@polumeyv/utilities/schema-primitives` | Effect Schema primitives (`Email`, `Uuid`, …) | `effect` |

Both peers are declared optional, so `bun install` stays quiet when you don't need them.

## Environment flags

`BROWSER`, `DEV`, and `NODE` resolve to a literal `true`/`false` at build time through the bundler's
export conditions (`browser` / `development` / `production` / `node`), so `if (DEV) { … }` is
dead-code-eliminated from production bundles. Without a condition set — a plain Node process, a test
runner — each falls back to a runtime environment sniff.

## License

MIT
