# Primitive Types

| Type | Since | Description |
|---|---|---|
| `NULL` | 0.1 | The absence of a value. Assignable to any type. |
| `NUMBER` | 0.1 | One numeric type (floating point where the host needs it; integer syntax allowed). |
| `STRING` | 0.1 | Unicode text. |
| `BOOLEAN` | 0.1 | `TRUE` / `FALSE`. |

## Notes

- `DATETIME` is deliberately **not** a primitive: it is the structural array `[DATE, TIME]`, so `TYPEOF(Datetime)` is `ARRAY` (0.5).
- `TYPEOF(value)` returns the runtime type name; for a class instance it returns the class name, for an enum the enum name (0.51, 0.61).

Source: OSLANG-SPEC.md §3
