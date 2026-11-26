# Object Creation

## NEW

`NEW Class()` / `NEW Class(args)` calls the `CONSTRUCTOR`:

```osl
VAR p = NEW PERSON("Ada")
```

## Default constructor

A class without a constructor gets a default parameterless constructor.

## Constructor overloading (0.3)

Multiple constructors with different signatures are allowed; an ambiguous call is a compile error.

## BASE

`BASE(args)` inside a `CONSTRUCTOR` calls the parent class's constructor on the object being built:

```osl
CLASS CHILD : PARENT
    CONSTRUCTOR(label)
        BASE(label)
    END CONSTRUCTOR
END CLASS
```

The arguments written in the `BASE(...)` call are passed to the parent constructor, not the caller's own parameters.

## Object identity

`NEW` creates a distinct object instance each time. Two `NEW` calls produce objects that are unequal by identity (0.8).

Source: OSLANG-SPEC.md §8
