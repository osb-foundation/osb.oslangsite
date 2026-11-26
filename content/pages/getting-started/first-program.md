# First OSLANG Program

A minimal OSLANG program:

```osl
FUNCTION MAIN()
    PRINT "Hello, OSLANG 0.8!"
END FUNCTION
```

## Line by line

| Line | Meaning |
|---|---|
| `FUNCTION MAIN()` | Declares the entry-point function `MAIN`. Every OSLANG program needs one. |
| `PRINT "Hello, OSLANG 0.8!"` | Prints the string to the console. `PRINT` adds a trailing newline. |
| `END FUNCTION` | Ends the function declaration. |

## Key points

- `FUNCTION MAIN()` is required as the entry point.
- Strings use double quotes: `"..."`.
- Statements end at the end of the line — no semicolons.
- Keywords are case-insensitive: `print`, `Print`, and `PRINT` are the same token.

## A slightly larger example (variables + types)

```osl
FUNCTION MAIN()
    VAR count = 5
    VAR name = "Ada"
    PRINT name + " has " + count + " apples."
END FUNCTION
```

This program:
1. Declares a local variable `count` holding a `NUMBER`.
2. Declares a local variable `name` holding a `STRING`.
3. Concatenates and prints the result.

**Validation status:** illustrative. These examples use valid OSLANG 0.8 syntax consistent with the grammar, but they have not been executed against an official 0.8 runtime because no official interpreter release is published yet.
