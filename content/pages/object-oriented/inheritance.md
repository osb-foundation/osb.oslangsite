# Inheritance

## Single inheritance only

```osl
CLASS DOG : ANIMAL
    FUNCTION Speak()
        PRINT "Woof!"
    END FUNCTION
END CLASS
```

`CLASS Child: Parent` or `CLASS Child EXTENDS Parent` (0.3 introduced `EXTENDS`).

## Inherited members

Inherited fields and methods are available implicitly within the derived class:

```osl
CLASS BASE
    PUBLIC Name
END

CLASS CHILD : BASE
    FUNCTION SHOW()
        PRINT Name   ' resolves through BASE
    END FUNCTION
END CLASS
```

## VIRTUAL / OVERRIDE (0.3)

A derived class must override virtual methods explicitly. Overriding a non-virtual method is an error. Implicit overriding (0.2) is superseded.

```osl
CLASS ANIMAL
    VIRTUAL FUNCTION Speak()
        PRINT "Animal sound"
    END FUNCTION
END CLASS

CLASS DOG : ANIMAL
    OVERRIDE FUNCTION Speak()
        PRINT "Woof!"
    END FUNCTION
END CLASS
```

## INTERFACE (0.2)

A contract of member signatures. A class implementing it must provide public implementations; a `PRIVATE`/`PROTECTED` member does not satisfy the contract. A class may implement several interfaces.

## What is NOT supported

Multiple class inheritance, abstract classes, static members.

## Source

OSLANG-SPEC.md §8; OSLANG-0.72-SPEC.md
