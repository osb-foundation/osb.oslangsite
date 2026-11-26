# Conditional Statements

## IF / THEN / ELIF / ELSE / END

```osl
IF score >= 90 THEN
    PRINT "A"
ELIF score >= 80 THEN
    PRINT "B"
ELSE
    PRINT "C or below"
END
```

- `IF` begins a conditional block.
- `THEN` introduces the consequence.
- `ELIF` chains additional conditions.
- `ELSE` is the fallback.
- `END` terminates the block.

## SWITCH / CASE / DEFAULT (statement form, 0.3)

```osl
SWITCH day
    CASE 1
        PRINT "Monday"
    CASE 2
        PRINT "Tuesday"
    DEFAULT
        PRINT "Other day"
END
```

- First match only; **no fall-through**.
- `BREAK` exits the `SWITCH` (0.61).
- `SWITCH` is also available as an expression: `CASE1 => "Monday"` (0.3).

## Examples

```osl
IF Key.KEY = KEYCODE.ESC THEN
    EXIT()
END

IF Key.CTRL AND Key.KEY = KEYCODE.S THEN
    SAVE()
END
```

Source: OSLANG-SPEC.md §6
