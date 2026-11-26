# MATH

Since: 0.4.

## Constants

| Constant | Meaning |
|---|---|
| `MATH.PI` | π |
| `MATH.E` | e |

## Functions

| Member | Purpose |
|---|---|
| `MATH.SQRT(x)` | Square root. |
| `MATH.ABS(x)` | Absolute value. |
| `MATH.POW(x, y)` | x to the power y. |
| `MATH.FLOOR(x)` | Floor. |
| `MATH.CEIL(x)` | Ceiling. |
| `MATH.ROUND(x)` / `MATH.ROUND(x, digits)` | Round. |
| `MATH.TRUNC(x)` / `MATH.TRUNC(x, digits)` | Truncate. |
| `MATH.SIGN(x)` | Sign. |
| `MATH.MOD(x, y)` | Modulo. |
| `MATH.MIN(a, b)` / `MATH.MAX(a, b)` | Min / max. |
| `MATH.CLAMP(x, min, max)` | Clamp. |
| `MATH.RANDOM()` / `MATH.RANDOM(min, max)` | Random number. |
| `MATH.LOG(x)` / `MATH.LOG10(x)` | Logarithm. |
| `MATH.EXP(x)` | Exponential. |
| `MATH.SIN/COS/TAN/ASIN/ACOS/ATAN/ATAN2` | Trigonometry (radians). |

## Notes

- Bare global `SQRT`/`ABS`/`POW`/`FLOOR`/`CEIL` were removed in 0.4 in favor of `MATH.*`.
- The kernel port includes `MATH.*` (28 members) plus the legacy bare functions.

Source: OSLANG-SPEC.md §11.4
