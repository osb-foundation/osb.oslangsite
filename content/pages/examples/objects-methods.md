# Example: Objects and Methods

```osl
USING OSL.CONSOLE

CLASS Animal
    PUBLIC Name
    CONSTRUCTOR(n)
        ME.Name = n
    END CONSTRUCTOR
    FUNCTION Speak()
        PRINT "Animal sound"
    END FUNCTION
END CLASS

CLASS Dog : Animal
    OVERRIDE FUNCTION Speak()
        PRINT "Woof! I am " + ME.Name
    END FUNCTION
END CLASS

FUNCTION MAIN()
    VAR d = NEW Dog("Rex")
    PRINT d.Name          ' Rex
    d.Speak()             ' Woof! I am Rex
END FUNCTION
```

## What this demonstrates

- `CLASS`, fields, `CONSTRUCTOR`, `NEW`.
- Single inheritance (`: Animal`).
- `OVERRIDE`, `ME`.
- Method call `d.Speak()`.

**Validation status:** illustrative.

**Reference:** [Objects and Classes](../object-oriented/objects-classes.md) · [Object Creation](../object-oriented/object-creation.md) · [Inheritance](../object-oriented/inheritance.md) · [Member Access](../object-oriented/member-access.md)
