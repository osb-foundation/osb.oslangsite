# Logical Operators

| Operator | Meaning | Since | Notes |
|---|---|---|---|
| `AND` | Logical AND | 0.1 | Short-circuit. |
| `OR` | Logical OR | 0.1 | Short-circuit. |
| `NOT` | Logical NOT | 0.1 | Unary. |

## Short-circuit evaluation

`AND` and `OR` short-circuit: the right operand is not evaluated when the result is already determined.

## Examples

```osl
IF age >= 18 AND hasID THEN PRINT "Allowed"
IF key.CTRL AND key.KEY = KEYCODE.S THEN SAVE()
IF NOT loggedIn THEN PRINT "Please log in"
```

`|` is the **enum combination operator**, not logical OR. Logical OR remains `OR`.

Source: OSLANG-SPEC.md §5
