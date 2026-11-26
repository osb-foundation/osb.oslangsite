# Example: Advanced (OSLANG 0.8)

## Enum sets

```osl
ENUM PERMISSION
    READ
    WRITE
    EXECUTE
END ENUM

FUNCTION MAIN()
    VAR Permissions = PERMISSION.READ | PERMISSION.WRITE
    IF Permissions.CONTAINS(PERMISSION.READ) THEN
        PRINT "Can read"
    END
END FUNCTION
```

## Closures and capture

```osl
FUNCTION MakeAdder(X)
    RETURN Y => X + Y
END FUNCTION

FUNCTION MAIN()
    VAR add5 = MakeAdder(5)
    PRINT add5(3)   ' 8
END FUNCTION
```

Captured primitive `X` is copied into the closure environment.

## Object identity and equality (0.8)

```osl
FUNCTION MAIN()
    VAR a = NEW Dog("Rex")
    VAR b = NEW Dog("Rex")
    PRINT a = b      ' FALSE — distinct instances, identity equality

    VAR c = a
    PRINT a = c      ' TRUE — same instance

    VAR f1 = X => X + 1
    VAR f2 = X => X + 1
    PRINT f1 = f1    ' TRUE — reflexive (0.8)
    PRINT f1 = f2    ' FALSE — distinct closures
END FUNCTION
```

## What this demonstrates (0.8)

- Enum sets via `\|` and `CONTAINS()`.
- Closure creation and capture.
- Object identity: distinct instances unequal; same instance equal.
- Closure identity equality: reflexive self-comparison; distinct closures unequal.

> **Implementation status (0.8):** identity-based closure equality is **specified but not yet implemented** in current runtimes. The `f1 = f1` → `TRUE` behavior requires implementation work. Treat this example as illustrative of the specification, not as confirmed runtime behavior.

**Validation status:** illustrative for the 0.8 identity behavior; syntax is valid OSLANG 0.8.

**Reference:** [Object Identity and Equality](../object-oriented/object-identity-equality.md) · [Closures](../functions-scope/closures.md) · [Enums](../language-fundamentals/composite-types.md)
