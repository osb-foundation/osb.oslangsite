# Standard Library Overview

## Layering rule (0.6 onward)

OSLANG is three layers, and a feature belongs in exactly one:

| Layer | Prefix | Contents |
|---|---|---|
| Language core | — | keywords, statements, types, semantics. No I/O beyond `PRINT`/`INPUT`/`CLEAR`. |
| Standard library | `OSL.*` | generic capabilities: console, files, math, dates, JSON, i18n. |
| Host extensions | `OSB.*` | host-specific infrastructure (`OSB.NET`). |

Application behavior belongs in the application (`KISS.OSL`), never in the runtime.

## Modules available in OSLANG 0.8

| Module | Since | Description |
|---|---|---|
| `OSL.CONSOLE` | 0.7 | Terminal screen, cursor, colour, keyboard, frames. |
| `OSL.FILE` | 0.4 | File streams and operations. |
| `DIR` | 0.4 | Directory operations. |
| `MATH` | 0.4 | Mathematical functions and constants. |
| `DATE` / `TIME` | 0.5 | Date and time types and namespaces. |
| `OSL.I18N` | 0.6 | Internationalization. |
| `OSL.JSON` | 0.62 | JSON parsing/stringify. |
| `OSL.CSV` | 0.62 | CSV parsing/stringify. |
| `OSL.XML` | 0.62 | XML parsing/stringify. |
| `OSL.CNF` | 0.62 | OSB configuration. |
| `OSL.APP` | 0.7 | `ARGS`, `NAME`, `EXIT`. |
| `OSB.NET` | 0.62 | Host extension: `PING`, `DOWN`. |

Plus primitive methods on `STRING`, `NUMBER`, `BOOLEAN`, `ARRAY` (0.4/0.51).

## How to read this reference

Each module page lists every public function present in the OSLANG 0.8 standard library, with name, purpose, parameters, return value, supported types, behavior, limitations, and examples. No APIs or signatures are invented; only what is specified in `OSLANG-SPEC.md §11`.

## Deferred items

- `PARSE(UserClass, Text)` — binding text onto a user class — is deferred to a later version; in 0.62 `PARSE` is a library operation, not a grammar feature.
- Full HTTP verbs/auth/cookies, strict i18n missing-key mode, timezone-aware date/time, mouse/clipboard support are deferred.

Source: OSLANG-SPEC.md §11, §15
