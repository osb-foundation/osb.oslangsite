# Example: Expressions

```osl
FUNCTION MAIN()
    VAR a = 10
    VAR b = 3
    PRINT a + b        ' 13
    PRINT a - b        ' 7
    PRINT a * b        ' 30
    PRINT a / b        ' 3.333...
    PRINT a MOD b      ' 1
    PRINT a ** b       ' 1000
    PRINT a = b        ' FALSE
    PRINT a <> b       ' TRUE
    PRINT a > b        ' TRUE
    PRINT a AND (b = 2) ' FALSE
    PRINT NOT (a = b)  ' TRUE
END FUNCTION
```

## Operator precedence (highest first)

`**` → unary `-`/`NOT` → `*`/`/`/`%`/`MOD` → `+`/`-` → comparisons → `=`/`<>` → `AND` → `OR` → assignment `=`/`+=`.

Use parentheses to make grouping explicit.

**Validation status:** illustrative.

**Reference:** [Arithmetic Operators](../expressions-operators/arithmetic-operators.md) · [Comparison Operators](../expressions-operators/comparison-operators.md) · [Logical Operators](../expressions-operators/logical-operators.md) · [Operator Precedence](../expressions-operators/operator-precedence.md)
