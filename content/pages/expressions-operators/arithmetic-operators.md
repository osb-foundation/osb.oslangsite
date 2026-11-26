# Arithmetic Operators

| Operator | Meaning | Since | Notes |
|---|---|---|---|
| `+` | Addition / string concatenation | 0.1 | `+` also concatenates strings. |
| `-` | Subtraction / unary negation | 0.1 | Unary `-` has precedence level 2. |
| `*` | Multiplication | 0.1 | |
| `/` | Division | 0.1 | |
| `%` | Remainder | 0.1 | |
| `MOD` | Modulo | 0.1/0.51 | |
| `**` | Power | 0.51 | Right-associative, above `*` `/`. |

## Examples

```osl
VAR a = 10 + 5        ' 15
VAR b = 2 ** 3        ' 8
VAR c = 10 MOD 3      ' 1
VAR s = "Hi " + "there"   ' "Hi there"
```

`+` on two strings performs concatenation.

Source: OSLANG-SPEC.md §5
