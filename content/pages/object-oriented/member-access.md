# Member Access

## Implicit ME (0.72)

`ME` is the current object. From 0.72 it may be omitted whenever the identifier resolves unambiguously — for reads and calls, properties and methods:

```osl
FUNCTION Greet()
    PRINT Name        ' same as ME.Name
    SAVE()            ' same as ME.SAVE()
END FUNCTION
```

## Explicit ME

`ME.NAME` always refers to the current class and bypasses implicit resolution.

```osl
CLASS PERSON
    PUBLIC Name
    FUNCTION SETNAME(Name)
        Name = Name.TRIM()   ' parameter
        ME.Name = Name       ' property
    END FUNCTION
END CLASS
```

## ME outside an object context (0.73)

`ME` is only valid when an object instance exists. Using `ME` in a free function is an error:

```osl
FUNCTION MAIN()
    PRINT ME.Name   ' invalid unless MAIN is an instance method
END FUNCTION
```

## Visibility enforcement

`PUBLIC`/`PRIVATE`/`PROTECTED` are enforced on fields and methods. Reading or calling a member you may not see is a runtime error.

## Source

OSLANG-0.73-SPEC.md §14–21; OSLANG-SPEC.md §8
