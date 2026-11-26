# Operator Precedence

Precedence, highest first (0.51 pins the relative order of the 0.51 additions):

| Precedence | Operators | Notes |
|---|---|---|
| 1 | `**` | Power, right-associative, above `*` `/`. |
| 2 | unary `-` `NOT` | |
| 3 | `*` `/` `%` `MOD` | |
| 4 | `+` `-` | Also string concatenation. |
| 5 | `<` `<=` `>` `>=` | `DATE`/`TIME` compare chronologically (0.5). |
| 6 | `=` `<>` | Equality comparison. |
| 7 | `AND` | Short-circuit. |
| 8 | `OR` | Short-circuit. |
| 9 | postfix `++` `--` | Postfix only; prefix form is invalid. |
| 10 | `=` (assignment), `+=` | `+=` is the only compound assignment. |

## Additional notes

- `\|` combines enum values into an enum set (0.61). It is **not** logical OR and never applies to booleans.
- `=>` introduces an arrow function (0.51).
- Method chaining works on any expression returning a value: `"abc".TOUPPER().TRIM()`.

Use parentheses to make grouping explicit when precedence is unclear.

Source: OSLANG-SPEC.md §5
