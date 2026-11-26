# Error Handling

## TRY / CATCH (0.1)

```osl
TRY
    ' operation that may fail
CATCH ERR
    PRINT ERR   ' ERR holds the error message
END
```

- Catches runtime errors.
- `ERR` carries the error message.
- There is **no second exception mechanism**: I/O, JSON, and date errors all surface through `CATCH`.

## Error taxonomy (0.1)

Four categories are distinguished:

1. **Lexical** — invalid tokens/escapes.
2. **Syntax** — malformed statements.
3. **Semantic** — type errors, unknown symbols.
4. **Runtime** — errors raised during execution.

## EXIT (0.7)

`EXIT(Code)` ends the program with the given exit code.

## Source

OSLANG-SPEC.md §6, §14
