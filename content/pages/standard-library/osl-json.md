# OSL.JSON

Since: 0.62.

## API reference

| Member | Purpose |
|---|---|
| `OSL.JSON.PARSE(Text)` | Parse a JSON string. |
| `OSL.JSON.STRINGIFY(Value)` | Stringify a value. |
| `OSL.JSON.STRINGIFY(Value, TRUE)` | Pretty-printed stringify. |
| `OSL.JSON.READ(path)` | Read JSON from a file. |
| `OSL.JSON.WRITE(...)` | Write JSON to a file. |

## Deferred

`PARSE(UserClass, Text)` — binding text onto a user class — is deferred to a later version; in 0.62 `PARSE` is a library operation, not a grammar feature.

## Limitations

- `Conversions.ToDisplayString` throws for some value kinds (JSON values included), so `PRINT OSL.JSON.PARSE("{}")` can crash with an uncaught exception in the reference implementation.

Source: OSLANG-SPEC.md §11.7; OSLANG-GAP.md §2 (0.62)
