# Example: Variables and Types

```osl
FUNCTION MAIN()
    VAR count = 5
    VAR name = "Ada"
    GLOBAL appName = "OSLANG"
    PRINT name + " has " + count + " apples."
    PRINT appName
END FUNCTION
```

## Line by line

| Line | Explanation |
|---|---|
| `VAR count = 5` | Declares a local `NUMBER` variable. |
| `VAR name = "Ada"` | Declares a local `STRING` variable. |
| `GLOBAL appName = "OSLANG"` | Declares a global variable. |
| `PRINT name + " has " + count + " apples."` | Concatenates strings and numbers; prints the result. |

## What this demonstrates

- Local (`VAR`) and global (`GLOBAL`) declarations.
- String concatenation with `+`.
- Type stability: once `count` holds a `NUMBER`, it keeps that type.

**Validation status:** illustrative.

**Reference:** [Variables and Constants](../language-fundamentals/variables-constants.md) · [Primitive Types](../language-fundamentals/primitive-types.md) · [Type Rules](../language-fundamentals/type-rules-conversions.md)
