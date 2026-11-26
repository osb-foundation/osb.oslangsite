# Variables and Constants

## Declaration

- `VAR name` declares a **local** variable (0.1).
- `GLOBAL name` declares a **global** variable (0.1).

```osl
FUNCTION MAIN()
    VAR local = 10        ' local variable
    GLOBAL appName = "OSLANG"   ' global variable
END FUNCTION
```

## Type stability (0.1)

Once a variable holds a non-`NULL` value of a type, it keeps that type. `NULL` may be assigned to it until a real value arrives.

## Constants

OSLANG 0.8 does not define a dedicated constant declaration. `NULL`, `TRUE`, `FALSE`, and enum members are the language's constant-like values. There is no `CONST` keyword.

## Scope

Local variables have the highest identifier-resolution priority. See [Scope Rules](../functions-scope/scope-rules.md) for the full resolution order.

Source: OSLANG-SPEC.md §4
