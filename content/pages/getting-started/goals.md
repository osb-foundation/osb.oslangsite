# Design Goals and Programming Model

## Documented design goals (OSLANG 0.8)

OSLANG 0.8 formalizes the language-level memory semantics approved for the 0.8 release. Its documented goals are:

| Goal | Description | Source |
|---|---|---|
| Object identity | Managed objects (arrays, class instances, closures, enum sets) have logical identity independent of their physical memory representation. | OSLANG 0.8 spec §2 |
| Equality by value category | Equality is determined by value category (identity vs. value equality). | OSLANG 0.8 spec §3 |
| Closure equality (breaking) | Closures compare by identity; a closure equals itself; distinct closures remain unequal. | OSLANG 0.8 spec §4 |
| Closure capture semantics | Captured primitives are copied; captured object references alias the same object. | OSLANG 0.8 spec §5 |
| Object lifetime | Reachable objects remain valid; unreachable objects may be reclaimed at implementation-defined times. | OSLANG 0.8 spec §7 |
| Allocation failure deferred | Out-of-memory behavior is unresolved; no catchable OOM guarantee. | OSLANG 0.8 spec §8 |

> **Note:** Physical heap allocation does not automatically confer language-level object identity. A value stored on the heap is not, by that fact alone, a managed object with identity semantics.

## Programming model

OSLANG supports:

- **Procedural programming** — `IF/WHILE/FOR/DO` statements, `FUNCTION` declarations, `PRINT`/`INPUT`/`CLEAR` I/O.
- **Object-oriented programming** — classes, single inheritance, constructors, properties, methods, visibility (`PUBLIC`/`PRIVATE`/`PROTECTED`), implicit `ME`.
- **Event-driven programming** — `EVENT`/`ON`/`RAISE` (specified in 0.3).
- **Functional-style closures** — arrow functions (`=>`) capture their enclosing scope.

Key characteristics:

- **Dynamically typed with type stability:** once a variable holds a non-`NULL` value of a type, it keeps that type; `NULL` may be assigned until a real value arrives.
- **Case-insensitive** everywhere: keywords, identifiers, enum members, property names.
- **Line-oriented:** a statement ends at the end of the line; `;` is not a statement terminator.
- **Order-independent declarations:** declarations are resolved after the full program is parsed.
- **Entry point:** `FUNCTION MAIN()`, optionally taking a single `ARGS` parameter.

## What is intentionally NOT in the language

Per the specification's explicit non-goals, OSLANG 0.8 does not specify: `GOTO`/`GOSUB`, multiple inheritance, abstract or static classes, operator overloading, records, structs, dictionaries, `FOR EACH` over non-collections, reflection, async/await, threads, pointers, or arbitrary host interop.

These omissions are documented so the boundary of the language is clear. Do not assume their presence.
