# Statement Structure

## Line-oriented statements

OSLANG is line-oriented: a statement ends at the end of the line. **`;` is not a statement terminator.**

```osl
PRINT "first"
PRINT "second"
```

## Block termination

Blocks are terminated with `END` (and the more specific `END FUNCTION`, `END CLASS`, `END ENUM`, `END ON` in later versions). The block-structure keywords `END`, `ELSE`, `ELIF`, `THEN`, `CASE`, `DEFAULT`, `CATCH` are reserved.

## Statement types

OSLANG 0.8 supports these statement categories:

- Output: `PRINT`, `SHOW`, `CLEAR`
- Input: `INPUT`
- Declarations: `VAR`, `GLOBAL`, `FUNCTION`, `CLASS`, `ENUM`
- Control flow: `IF`, `WHILE`, `DO`, `FOR`, `SWITCH`, `BREAK`, `CONTINUE`, `RETURN`
- Error handling: `TRY`, `CATCH`
- Modules: `USING`
- Events: `EVENT`, `ON`, `RAISE`

Source: OSLANG-SPEC.md §2, §6
