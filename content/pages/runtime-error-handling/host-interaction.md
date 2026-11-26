# Host Interaction

## OSL.APP (0.7)

| Member | Purpose |
|---|---|
| `ARGS` | Read-only command-line argument array (global and `OSL.APP.ARGS`). |
| `NAME()` | Application name. |
| `EXIT(Code)` | End the program with the given exit code. |

## OSB.NET (0.62, host extension)

| Member | Purpose |
|---|---|
| `PING(Host)` | → `{ success, host, time }`. |
| `DOWN(URL)` / `DOWN(URL, Options)` | Download; options `timeout`, `headers`. |

Response fields `STATUS`/`HEADERS`/`BODY` and verbs `GET`/`POST`/`PUT`/`PATCH`/`DELETE`/`HEAD` are **future work**, not specified in 0.62.

## Host-specific infrastructure

`OSB.*` namespaces are host-specific infrastructure; application behavior belongs in the application, not the runtime.

## Source

OSLANG-SPEC.md §11.8, §11.9
