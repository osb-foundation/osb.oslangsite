# DATE and TIME

Since: 0.5.

## DATE

| Constructor | Purpose |
|---|---|
| `DATE.NOW()` | Current date. |
| `DATE.NEW(Y, M, D)` | Date from year/month/day. |
| `DATE.FROMNUMBER(UnixEpoch)` | Date from Unix epoch. |

| Method | Purpose |
|---|---|
| `YEAR()` `MONTH()` `DAY()` | Components. |
| `DAYOFWEEK()` `DAYOFYEAR()` | Ordinals. |
| `MONTHNAME()` `DAYNAME()` | Names. |
| `ISLEAPYEAR()` | Leap-year test. |
| `DAYSINMONTH()` | Days in month. |
| `FORMAT(Pattern)` | Formatted string. |
| `TONUMBER()` / `TOSTRING()` | Conversion. |

## TIME

| Constructor | Purpose |
|---|---|
| `TIME.NOW()` | Current time. |
| `TIME.NEW(H, M, S)` | Time from hour/min/sec. |
| `TIME.FROMNUMBER(Seconds)` | Time from seconds. |
| `TIME.MIDNIGHT()` | Midnight. |

| Method | Purpose |
|---|---|
| `HOUR()` `MINUTE()` `SECOND()` `MILLISECOND()` | Components. |
| `FORMAT(Pattern)` | Formatted string. |
| `TONUMBER()` / `TOSTRING()` | Conversion. |

## Comparison

`DATE` and `TIME` values compare chronologically.

## Limitations

- No implicit date/time arithmetic.
- No timezone objects.
- No duration type.
- `DATETIME` is not a primitive; it is the structural array `[DATE, TIME]`.

Source: OSLANG-SPEC.md §11.5
