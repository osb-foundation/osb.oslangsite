# Properties and Methods

## Fields (properties)

```osl
CLASS PERSON
    PUBLIC Name
    PRIVATE Age
END CLASS
```

| Modifier | Reachable from |
|---|---|
| `PUBLIC` | anywhere |
| `PRIVATE` | any code inside the declaring class |
| `PROTECTED` | the declaring class and its descendants |

Reading or calling a member you may not see is a runtime error, trappable with `TRY ... CATCH`. Outside any method only `PUBLIC` is reachable.

## Methods

```osl
CLASS PERSON
    PUBLIC Name
    FUNCTION Greet()
        PRINT "Hello " + ME.Name
    END FUNCTION
END CLASS
```

Methods can be called bare (`Greet()` == `ME.Greet()`) or explicitly (`ME.Greet()`).

## Method chaining

Method chaining works on any expression returning a value (0.4):

```osl
"abc".TOUPPER().TRIM()
```

## Primitive methods

`STRING`, `NUMBER`, `BOOLEAN`, and `ARRAY` values have methods (0.4/0.51). See [Primitive Methods](../standard-library/primitive-methods.md).

## Source

OSLANG-SPEC.md §8, §12
