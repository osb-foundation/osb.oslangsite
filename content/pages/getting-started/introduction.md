# Introduction

OSLANG is the scripting language for **OSB (Operating System, made Basic)**, a DOS-inspired operating system built from scratch.

It is a complete, dynamically typed, interpreted programming language: a lexer, parser, compiler, and runtime. Programs are stored in `.osl` files and executed by the OSLANG interpreter, with `FUNCTION MAIN()` as the entry point.

## Design influences

OSLANG draws design influence from:

- **Euphoria** — approachable, readable syntax and rapid development.
- **BASIC** — simple, line-oriented statements and an accessible programming model.
- **Python** — readability and a low barrier to entry.

These are **design influences**, not claims of syntax or semantic compatibility with any of them. OSLANG is its own language, defined by the [OSLANG 0.8 specification](../language-fundamentals/../..) and its base version, OSLANG 0.73.

## What this version documents

This site documents **OSLANG 0.8** exclusively.

OSLANG 0.8 is a **breaking-change release** whose primary goal is to formalize language-level **object identity, equality by value category, closure semantics, and object lifetime**.

The intentional change in 0.8 is **closure equality**: closures now compare by identity, so a closure is equal to itself (reflexive) while distinct closures remain unequal. Previously closures compared as always unequal, including a closure compared with itself.

Apart from that intentional change, 0.8 preserves the semantics of OSLANG 0.73. **No new syntax, operators, or standard-library APIs are introduced in 0.8.** The complete language core (statements, types, operators, functions, classes, standard library) comes from OSLANG 0.73 and earlier versions and is documented throughout this site.

## OSLANG and OSB

OSLANG is a programming language. OSB is an operating system. They are related, separate projects:

- OSLANG scripts run on the OSB platform.
- Host capabilities are exposed through `OSL.*` (standard library) and `OSB.*` (host extension) APIs.

See [OSB Ecosystem](../../ecosystem.html) for the relationship and links.

## Language versions

| Version | Status | Notes |
|---|---|---|
| **0.8** | Documented here | Current documented target. Object identity, equality, closure semantics, lifetime. Breaking change (closure equality). |
| 0.73 | Base for 0.8 | Keyboard `KEYCODE` enum, identifier resolution order, assignment shadowing. |
| 0.1 → 0.72 | Historical | Earlier language versions; not part of this reference. |

Future language versions, if documented, will be explicitly versioned and will not be mixed into this 0.8 reference. See [Version History](../../versions.html).
