# Running and Understanding Examples

## Example labeling convention

Every code example in this documentation carries one of two labels:

- **Executed and validated** — run against an interpreter and the output confirmed. As of this writing, **no examples carry this label** because no official OSLANG 0.8 interpreter release is available.
- **Illustrative** — uses valid OSLANG 0.8 syntax consistent with the official grammar and documented APIs, but has not been executed. This is the default label for all examples here.

Never assume an example was executed unless it is explicitly labeled as executed.

## Where examples come from

Examples are drawn from, or consistent with:

- `osb.oslang/samples/seed/` — `hello.osl`, `class_demo.osl`, `simple.osl`, `enum_demo.osl`, `trycatch.osl`, `phase0/1/2.osl`.
- `osb.oslang/samples/03-MultiFile/` — `Main.osl`, `Math.osl`, `Person.osl`.
- `osb.oslang/tests/conformance/` — the conformance corpus organized by topic (lexical, control flow, variables, functions, OOP, arrays, strings, error handling, standard library).

Sample programs that ship with the repository (for reference, not all runnable today):

| Sample | Content |
|---|---|
| `samples/seed/hello.osl` | `USING OSL.CONSOLE` + `PRINT` greeting |
| `samples/seed/class_demo.osl` | `CLASS Animal` / `CLASS Dog : Animal`, constructors, methods |
| `samples/seed/trycatch.osl` | `TRY / CATCH` error handling |
| `samples/seed/enum_demo.osl` | `ENUM` declaration and usage |
| `samples/03-MultiFile/Main.osl` | Multi-file program with `USING` |

## Understanding example output

Where an example's expected output is shown, it is derived from the language semantics in the specification, not from an executed run. Treat it as the **specified behavior**, subject to confirmation once a compliant runtime exists.

## Conformance tests

The repository maintains a conformance corpus under `tests/conformance/`, with `.osl` source files plus `.out` / `.in` expected-output files and tags. These are the authoritative behavioral reference for implementations, not a substitute for the specification.
