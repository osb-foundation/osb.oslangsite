# Objects and Classes

## Class declaration

```osl
CLASS PERSON
    PUBLIC Name
    CONSTRUCTOR(n)
        ME.Name = n
    END CONSTRUCTOR
    FUNCTION Greet()
        PRINT "Hello " + ME.Name
    END FUNCTION
END CLASS
```

- `CLASS name` declares a class.
- Fields default to `PUBLIC`; `PUBLIC`/`PRIVATE`/`PROTECTED` apply to fields and methods.
- `CONSTRUCTOR` runs when the object is created with `NEW`.

## Object type

A class instance has type `OBJECT`; `TYPEOF(instance)` returns the class name.

## Objects are managed objects

Class instances are **managed objects** with logical identity (0.8). Two distinct instances are unequal even if their fields match; equality is by object identity.

## What is NOT supported

Per the specification's explicit non-goals: multiple class inheritance, abstract classes, static members/classes, custom property getters/setters, reflection.

Source: OSLANG-SPEC.md §3, §8, §15, §17
