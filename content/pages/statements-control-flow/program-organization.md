# Program Organization

## Modules (USING)

`USING ModuleName` imports a library module or another source file. It must appear before any declaration. Circular imports are rejected; unknown modules are an error. Modules are cached by canonical path.

```osl
USING OSL.CONSOLE
USING OSL.FILE
```

## Declaration order independence (0.3)

Declarations are order-independent within a module. The pipeline is: lexing → parsing → symbol discovery → type resolution → semantic validation → execution. A function can reference a function defined later.

## Namespaces

- Language core: no prefix (keywords, statements, types).
- Standard library: `OSL.*` (console, files, math, dates, JSON, etc.).
- Host extensions: `OSB.*` (host-specific infrastructure such as `OSB.NET`).

Users cannot define names inside the reserved `OSL` and `OSB` namespaces.

Source: OSLANG-SPEC.md §10

## Events (0.3)

`EVENT Name` declares an event, `ON Name ... END ON` declares a handler block, and `RAISE Name` raises an event. Events are specified once in 0.3 and never revisited; whether they are required for 0.73 is not stated by any version. Treat event support as implementation-dependent.

Source: OSLANG-SPEC.md §6, §10
