# OSB.NET

Since: 0.62 (host extension).

## API reference

| Member | Purpose | Returns |
|---|---|---|
| `OSB.NET.PING(Host)` | Ping a host. | `{ success, host, time }` |
| `OSB.NET.DOWN(URL)` / `OSB.NET.DOWN(URL, Options)` | Download a URL. Options: `timeout`, `headers`. | Response object |

## Response fields

`STATUS`, `HEADERS`, `BODY`.

## Verbs — future work

Verbs `GET`/`POST`/`PUT`/`PATCH`/`DELETE`/`HEAD` and auth/cookies are **future work**, not specified in 0.62.

## Limitations

- `OSB.NET` is a host extension; the kernel port does not implement it.

Source: OSLANG-SPEC.md §11.9
