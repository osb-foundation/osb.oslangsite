# Assignment

## Operators

| Operator | Meaning | Since | Notes |
|---|---|---|---|
| `=` | Assignment (statement) / equality (expression) | 0.1 | Context determines meaning. |
| `+=` | Compound assignment (add and assign) | 0.51 | The only compound assignment. |

## Bare-identifier assignment shadowing (0.73)

Assigning to a bare identifier inside a method follows the same resolution order as reading. If a local variable or parameter exists with that name, the assignment updates the local/parameter; otherwise it falls through to the class property.

```osl
CLASS PERSON
    PUBLIC Name
    FUNCTION SETNAME(Name)
        Name = Name.TRIM()   ' updates the parameter, not ME.Name
        ' To update the property: ME.Name = Name.TRIM()
    END FUNCTION
END CLASS
```

## Examples

```osl
VAR x = 10
x = x + 1        ' 11
x += 5           ' 16
```

Source: OSLANG-SPEC.md §5; OSLANG-0.73-SPEC.md §20
