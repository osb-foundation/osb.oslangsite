# Loops

## WHILE (pre-test)

```osl
VAR i = 0
WHILE i < 5
    PRINT i
    i = i + 1
END
```

## DO / WHILE (post-test)

```osl
DO
    PRINT "runs at least once"
WHILE condition
END
```

## FOR / TO / STEP

```osl
FOR i = 1 TO 10
    PRINT i
END

FOR i = 1 TO 10 STEP 2
    PRINT i   ' 1, 3, 5, 7, 9
END
```

- Bounds are inclusive.
- `STEP` is optional (defaults to 1).

## FOR / IN (0.62)

```osl
FOR Item IN Collection
    PRINT Item
END
```

Iterates over any collection.

## Examples

```osl
VAR sum = 0
FOR i = 1 TO 100
    sum = sum + i
END
PRINT sum   ' 5050
```

Source: OSLANG-SPEC.md §6
