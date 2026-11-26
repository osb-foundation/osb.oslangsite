# Example: Control Flow

```osl
FUNCTION MAIN()
    VAR score = 85

    IF score >= 90 THEN
        PRINT "A"
    ELIF score >= 80 THEN
        PRINT "B"
    ELSE
        PRINT "C or below"
    END

    VAR i = 0
    WHILE i < 3
        PRINT i
        i = i + 1
    END

    VAR day = 2
    SWITCH day
        CASE 1
            PRINT "Monday"
        CASE 2
            PRINT "Tuesday"
        DEFAULT
            PRINT "Other day"
    END
END FUNCTION
```

## What this demonstrates

- `IF` / `ELIF` / `ELSE` / `END` (first match only; no fall-through in `SWITCH`).
- `WHILE` loop.
- `SWITCH` / `CASE` / `DEFAULT` / `END`.

`BREAK` exits a loop or `SWITCH`; `CONTINUE` skips to the next iteration.

**Validation status:** illustrative.

**Reference:** [Conditional Statements](../statements-control-flow/conditional-statements.md) · [Loops](../statements-control-flow/loops.md) · [Flow-Control Statements](../statements-control-flow/flow-control-statements.md)
