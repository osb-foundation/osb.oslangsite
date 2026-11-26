# Local Variables

## Declaration

`VAR name` declares a local variable (0.1):

```osl
FUNCTION MAIN()
    VAR count = 10
    VAR name = "Ada"
END FUNCTION
```

## Priority

Local variables have the highest identifier-resolution priority. A local shadows a class property, global, enum type, function, and class of the same name.

## Shadowing (0.73)

Inside a class method, a local variable or parameter shadows a class property of the same name:

```osl
CLASS PERSON
    PUBLIC Name
    FUNCTION SET(Name)
        VAR Name = "local"   ' shadows ME.Name
        PRINT Name           ' prints "local"
        PRINT ME.Name        ' prints the property
    END FUNCTION
END CLASS
```

## Lifetime

Locals exist for the duration of the function/method invocation. Captured values remain usable after the original scope exits (closure capture, 0.8).

Source: OSLANG-SPEC.md §4; OSLANG-0.73-SPEC.md §12, §20; OSLANG-0.8-SPEC.md §5
