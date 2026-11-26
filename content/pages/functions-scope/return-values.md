# Return Values

## RETURN

`RETURN value` returns a value from a function or method:

```osl
FUNCTION Add(A, B)
    RETURN A + B
END FUNCTION
```

A function may return any value type, including `NULL`, objects, and closures.

## Closure return values

Because closures are first-class values, a function can return a closure:

```osl
FUNCTION MakeAdder(X)
    RETURN Y => X + Y
END FUNCTION
```

Closure capture semantics apply (see [Closures](closures.md)).

## Source

`RETURN` (0.1); closure support (0.51); closure equality (0.8).

Source: OSLANG-SPEC.md §5, §7
