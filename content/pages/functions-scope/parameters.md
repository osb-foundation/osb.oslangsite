# Parameters

## Passing

Parameters are **passed by value**.

## MAIN ARGS

`FUNCTION MAIN()` may take a single `ARGS` parameter. Command-line arguments arrive as the read-only `ARGS` array, exposed globally and as `OSL.APP.ARGS` (0.41/0.7).

```osl
FUNCTION MAIN(ARGS)
    PRINT "Hello " + ARGS[0]
END FUNCTION
```

## Default parameter values

Default parameter values are supported by the reference implementation (host) but are not specified in any language version. Treat them as implementation-dependent.

## Parameters vs. properties (0.73)

Inside a method, a parameter takes precedence over a class property of the same name. To update the property, use explicit `ME.`:

```osl
CLASS PERSON
    PUBLIC Name
    FUNCTION SETNAME(Name)
        Name = Name.TRIM()   ' updates the parameter
        ME.Name = Name       ' updates the property
    END FUNCTION
END CLASS
```

Source: OSLANG-SPEC.md §4, §7; OSLANG-0.73-SPEC.md §13
