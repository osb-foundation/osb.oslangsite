# Runtime Errors

## Categories

OSLANG 0.8 inherits the four-category error taxonomy from 0.1:

| Category | Meaning |
|---|---|
| Lexical | Invalid token, escape, or lexeme. |
| Syntax | Malformed statement or expression. |
| Semantic | Type error, unknown symbol, invalid override. |
| Runtime | Error raised during program execution. |

0.2 adds interface/implementation errors; 0.3 adds duplicate-declaration, unknown-symbol, invalid-inheritance, invalid-override, ambiguous-overload, circular-`USING`, and missing-`MAIN` errors.

## CATCH

`TRY ... CATCH ERR ... END` catches runtime errors; `ERR` holds the message. Every `OsFail*` routes through the raise path so errors raised inside a call are visible to `CATCH`.

## Uncatchable failures

Defects such as `Conversions.ToDisplayString` throwing for some value kinds can produce exceptions `TRY/CATCH` cannot catch in the reference implementation. These are implementation defects, not language guarantees.

## Allocation failure

Allocation-failure semantics are **unresolved and deferred** (0.8 §8). There is no catchable out-of-memory behavior and no new `CATCH` semantics.

Source: OSLANG-SPEC.md §14; OSLANG-0.8-SPEC §8; OSLANG-GAP.md §4
