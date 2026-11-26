# Execution Model

## Pipeline

1. **Lexing** — source is tokenized (case-insensitive).
2. **Parsing** — AST is built; declarations are order-independent.
3. **Symbol discovery → type resolution → semantic validation → execution.**

## Entry point

`FUNCTION MAIN()` is the entry point and runs first. It may take zero parameters or a single `ARGS` parameter.

## Command-line arguments

Arguments arrive as the read-only `ARGS` array, exposed globally and as `OSL.APP.ARGS`.

## Runtime availability

No official interpreter/runtime release has been published. `OSLANG.EXE` does not exist yet. When available, run a program with:

```bash
OSLANG program.osl [arg1 arg2 ...]
```

## Errors at runtime

Runtime errors surface through `TRY ... CATCH`, with `ERR` holding the message. `EXIT(Code)` ends the program.

Source: OSLANG-SPEC.md §7; osb.oslang/README.md; OSLANG-0.8-SPEC §7
