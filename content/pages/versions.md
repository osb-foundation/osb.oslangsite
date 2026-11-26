# Version History

## Documented language version: OSLANG 0.8

This documentation site targets **OSLANG 0.8** exclusively. It does not mix older or future language versions into the 0.8 reference.

## Version lineage

| Version | Goal (from the spec) | Kind | Spec file | Documented here? |
|---|---|---|---|---|
| 0.1 | BASIC-flavoured core | initial | OSLANG 0.1 spec | No (historical) |
| 0.2 | Add OOP without losing BASIC simplicity | additive | OSLANG-0.2-SPEC.md | No (historical) |
| 0.3 | Multi-file, `SWITCH`, events, generics, overloading, virtual/override | additive | OSLANG-0.3-SPEC.md | No (historical) |
| 0.4 | Practical standard library | breaking | OSLANG-0.4-SPEC.md | No (historical) |
| 0.5 | Native `DATE`/`TIME` | additive | OSLANG-0.5-SPEC.md | No (historical) |
| 0.51 | `SHOW`, arrow functions, operators, nested arrays | additive | OSLANG-0.51-SPEC.md | No (historical) |
| 0.6 | `OSL` standard-library concept, `OSL.I18N` | additive | OSLANG-0.6-SPEC.md | No (historical) |
| 0.61 | Enums, enum sets, `SWITCH`, strings | additive | OSLANG-0.61-SPEC.md | No (historical) |
| 0.62 | JSON, CSV, XML, CNF, HTTP | additive | OSLANG-0.62-SPEC.md | No (historical) |
| 0.7 | `OSL.CONSOLE`, `OSL.APP`, keyboard event | additive | OSLANG-0.7-SPEC.md | No (historical) |
| 0.72 | Implicit `ME`, typed keyboard events, enum flags | breaking | OSLANG-0.72-SPEC.md | No (historical) |
| 0.73 | `KEYCODE`, identifier resolution, assignment shadowing | breaking | OSLANG-0.73-SPEC.md | Base for 0.8 |
| **0.8** | Object identity, equality, closure semantics, lifetime | **breaking** | **OSLANG-0.8-SPEC.md** | **Yes — this site** |

## What changed in 0.8

OSLANG 0.8 is explicitly a **breaking release**. The normative change:

- **Closure equality** becomes identity-based and reflexive: a closure equals itself; distinct closures remain unequal. Previously closures always compared unequal (including a closure with itself).

Everything else is retained from 0.73:
- Equality semantics for non-closure categories.
- Closure capture semantics.
- KeyEvent classification.
- Object lifetime.
- Allocation-failure deferral.

**No new syntax, operators, or standard-library APIs are introduced in 0.8.**

## Source of truth per section

Each documentation page carries a "Spec" tag and a source citation pointing to the authoritative specification file in the `osb.oslang` repository. The OSLANG 0.8 specification is the normative source for language behavior; the interpreter/runtime is implementation evidence, not permission to invent semantics.

## Future versions

If additional language versions are documented later, they will be explicitly versioned with their own navigation, and will not be mixed into this 0.8 reference. This site does not imply that future versions already exist.

## Repository

All specification files live in: <https://github.com/osb-foundation/osb.oslang>
