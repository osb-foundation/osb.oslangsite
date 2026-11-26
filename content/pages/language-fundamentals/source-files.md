# Source Files

## File extension

OSLANG source files use the **`.osl`** extension. The editor extension (v0.1.4) associates `.osl` with the `oslang` language id (scope `source.oslang`).

## Entry point

Every OSLANG program defines an entry point:

```osl
FUNCTION MAIN()
    PRINT "Hello"
END FUNCTION
```

`FUNCTION MAIN()` may take zero parameters or a single `ARGS` parameter:

```osl
FUNCTION MAIN(ARGS)
    PRINT "Argument count: " + COUNT(ARGS)
END FUNCTION
```

## Program structure

A program is a sequence of declarations (functions, classes, enums, globals). Declarations are **order-independent**: the compiler performs lexing → parsing → symbol discovery → type resolution → semantic validation → execution, so a function can call another defined later in the same file.

## Modules

`USING ModuleName` imports a library module or another source file and must appear before any declaration. Circular imports are rejected; unknown modules are an error.

Source: OSLANG-SPEC.md §2, §10
