# Example: Standard Library Usage

```osl
USING OSL.CONSOLE
USING OSL.FILE

FUNCTION MAIN()
    VAR now = DATE.NOW()
    PRINT "Year: " + now.YEAR()

    VAR nums = [1, 2, 3, 4, 5]
    PRINT "Sum: " + REDUCE(nums, 0, FUNCTION(a, b) RETURN a + b END FUNCTION)

    IF OSL.FILE.EXISTS("config.cnf") THEN
        PRINT "Config found."
    END
END FUNCTION
```

> **Note:** `REDUCE` takes a named function callback; arrow functions work too. Array literal syntax and `DATE.NOW()` are shown for illustration; confirm exact array-literal and callback behavior against the runtime.

## Other standard-library examples

- `MATH.SQRT(16)` → `4`
- `OSL.CONSOLE.WRITE(1, 1, "Hello")`
- `OSL.JSON.STRINGIFY({a: 1})`

**Validation status:** illustrative. Some calls (array literals, object literals, `REDUCE` signature) depend on implementation details not fully pinned by the specification; treat as illustrative until a compliant runtime confirms them.

**Reference:** [Standard Library](../standard-library/index.md) · [DATE/TIME](../standard-library/date-time.md) · [OSL.FILE](../standard-library/osl-file.md) · [OSL.JSON](../standard-library/osl-json.md) · [Primitive Methods](../standard-library/primitive-methods.md)
