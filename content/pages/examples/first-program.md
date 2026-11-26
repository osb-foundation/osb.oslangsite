# Example: First Program

```osl
FUNCTION MAIN()
    PRINT "Hello, OSLANG 0.8!"
END FUNCTION
```

## Line by line

| Line | Explanation |
|---|---|
| `FUNCTION MAIN()` | Declares the entry-point function. Every OSLANG program needs one. |
| `PRINT "Hello, OSLANG 0.8!"` | Prints the string; `PRINT` adds a trailing newline. |
| `END FUNCTION` | Ends the function declaration. |

## Key points

- `FUNCTION MAIN()` is required as the entry point.
- Statements end at the end of the line — no semicolons.
- Keywords are case-insensitive.

**Validation status:** illustrative. Valid OSLANG 0.8 syntax; not executed against an official runtime (none published).

**Reference:** [Functions](../functions-scope/function-declarations.md) · [PRINT](../runtime-error-handling/input-output.md)
