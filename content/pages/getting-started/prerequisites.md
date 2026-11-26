# Prerequisites and Execution Environment

## What you need

OSLANG 0.8 is a language specification plus implementations. As of this documentation:

- **Source language:** `.osl` text files, written in any text editor.
- **Editor support:** the [OSLANG VS Code / VSCodium extension](downloads.html#vscode-extension) (v0.1.4) provides syntax highlighting and IntelliSense.
- **Runtime:** an OSLANG interpreter/runtime to execute `.osl` programs.

## Execution environment status

> **Status: no official interpreter release has been published.**

The `osb.oslang` repository (version `0.8.0`, codename "Olorun") tracks the language implementation (lexer, parser, compiler, runtime, specs). However:

- `OSLANG.EXE` does not exist yet.
- `.OSL` dispatch is not implemented yet.
- The new engine is under phased delivery; the reference implementation (`reference/Osb.Lang`) is currently at version `0.72` and does not yet implement the 0.8 closure-equality behavior.

See the [Downloads](downloads.html) page for the accurate availability state of the runtime and the editor extension.

## How a program executes

1. Source is lexed into tokens (case-insensitive).
2. The parser builds an AST; declarations are order-independent.
3. Symbol discovery → type resolution → semantic validation → execution.
4. `FUNCTION MAIN()` is the entry point and runs first.

## Running examples

The examples in this site use actual OSLANG 0.8 syntax. Unless an example is explicitly labeled as **executed and validated**, treat it as **illustrative** — it has not necessarily been run against an interpreter, because no official runtime release is available yet.

When a runtime becomes available, run a program with:

```bash
OSLANG program.osl [arg1 arg2 ...]
```

Command-line arguments arrive as the read-only `ARGS` array, exposed globally and as `OSL.APP.ARGS`.
