# Type Rules and Conversions

## Type stability

Once a variable holds a non-`NULL` value of a type, it keeps that type; `NULL` may be assigned until a real value arrives (0.1).

## TYPEOF

`TYPEOF(value)` returns the runtime type name:
- For a class instance, returns the class name.
- For an enum, returns the enum name (0.51, 0.61).

## Conversions

| Conversion | Since | Notes |
|---|---|---|
| `STR(value)` | 0.1 | Convert to STRING. |
| `NUMBER(value)` | 0.1 | Convert to NUMBER. |
| `BOOL(value)` | 0.1 | Convert to BOOLEAN. |

`SQRT`/`ABS`/`POW`/`FLOOR`/`CEIL` were removed as global functions in 0.4 in favor of `MATH.*`.

Source: OSLANG-SPEC.md §3, §5, §12
