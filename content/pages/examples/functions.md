# Example: Functions

```osl
FUNCTION Add(A, B)
    RETURN A + B
END FUNCTION

FUNCTION MAIN()
    PRINT Add(2, 3)          ' 5

    VAR double = X => X * 2   ' arrow function / closure
    PRINT double(7)          ' 14
END FUNCTION
```

## What this demonstrates

- Function declaration with parameters and `RETURN`.
- Parameters passed by value.
- Arrow function (0.51) capturing nothing here; closures capture their enclosing scope.

**Validation status:** illustrative.

**Reference:** [Function Declarations](../functions-scope/function-declarations.md) · [Parameters](../functions-scope/parameters.md) · [Return Values](../functions-scope/return-values.md) · [Closures](../functions-scope/closures.md)
