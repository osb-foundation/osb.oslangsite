# Nested Functions

## Status

OSLANG does **not** specify nested function declarations (functions declared inside other functions). Functions are declared at module level.

## Arrow functions

Arrow functions (0.51) can be assigned to variables and returned from functions:

```osl
FUNCTION MakeAdder(X)
    RETURN Y => X + Y
END FUNCTION
```

This creates a closure, not a nested named function.

## Recursion

Recursive function declarations are supported (0.8 closure capture semantics confirm recursion support).

## Source

Arrow functions (0.51); recursion (0.8). Nested named functions: not specified.

Source: OSLANG-SPEC.md §5, §7; OSLANG-0.8-SPEC.md §5
