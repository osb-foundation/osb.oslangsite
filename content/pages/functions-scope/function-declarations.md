# Function Declarations

## Syntax

```osl
FUNCTION Add(A, B)
    RETURN A + B
END FUNCTION
```

- `FUNCTION name(params)` opens the declaration.
- `END FUNCTION` closes it.
- `RETURN value` returns a value.

## Parameters are passed by value

Parameters are passed by value; recursion is allowed.

## Overloading (0.3)

Same name, different signature; an ambiguous call is a compile error.

## Entry point

`FUNCTION MAIN()` is the entry point. It may take zero parameters or a single `ARGS` parameter:

```osl
FUNCTION MAIN(ARGS)
    PRINT "Arguments: " + JOIN(ARGS, ", ")
END FUNCTION
```

## Calling

A function may be called bare (`Add(1, 2)`) or with `OSL.`/class qualification.

Source: OSLANG-SPEC.md §7
