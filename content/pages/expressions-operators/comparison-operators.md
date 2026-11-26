# Comparison Operators

| Operator | Meaning | Since | Notes |
|---|---|---|---|
| `=` | Equality comparison | 0.1 | Not assignment in expression context. |
| `<>` | Inequality | 0.1 | |
| `<` | Less than | 0.1 | |
| `<=` | Less than or equal | 0.1 | |
| `>` | Greater than | 0.1 | |
| `>=` | Greater than or equal | 0.1 | |

## Equality semantics (0.8)

Equality is determined by **value category**:

| Value category | Equality |
|---|---|
| `NULL` | Equal only to `NULL` |
| Boolean | Value equality |
| Number | Value equality |
| String | Content equality |
| Enum | Enum type and member equality |
| Array | Object identity |
| Class instance | Object identity |
| EnumSet | Object identity |
| Closure | Object identity (0.8 breaking change) |
| KeyEvent | Preserved special-value behavior |

Source: OSLANG-SPEC.md §5; OSLANG-0.8-SPEC.md §3–4

## DATE/TIME comparison

`DATE` and `TIME` values compare chronologically (0.5).

## Examples

```osl
IF age = 18 THEN PRINT "Adult"
IF name <> "Ada" THEN PRINT "Not Ada"
IF date1 <= date2 THEN PRINT "Earlier or same day"
```

`=` and `<>` are equality comparisons; assignment in expression context uses `=` only as a statement.
