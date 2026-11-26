# Scope Rules

## Identifier resolution order (0.73)

When a bare identifier is read, OSLANG resolves it in this order (first match wins):

1. Current local scope (locals and parameters)
2. Current class properties (implicit `ME`)
3. Global variables
4. Enum types
5. Functions
6. Classes and interfaces

Explicit references such as `ME.NAME` bypass the implicit search.

## Assignment follows the same order (0.73)

Assigning to a bare identifier inside a method follows the same order. `Age = Age + 1` inside a method with a parameter `Age` increments the parameter; use `ME.Age = Age + 1` to touch the property.

## Deterministic

Because the resolution order is total, ordinary name collisions never raise an ambiguous-reference error — the higher-priority scope simply wins.

## Diagram

```
Identifier
    │
    ▼
Current local scope? ──YES──▶ RETURN
    │ NO
    ▼
Parameter? ──YES──▶ RETURN
    │ NO
    ▼
Current class? ──YES──▶ RETURN
    │ NO
    ▼
Global? ──YES──▶ RETURN
    │ NO
    ▼
Enum type? ──YES──▶ RETURN
    │ NO
    ▼
Function? ──YES──▶ RETURN
    │ NO
    ▼
Class/Interface? ──YES──▶ RETURN
    │ NO
    ▼
ERROR
```

Source: OSLANG-SPEC.md §4; OSLANG-0.73-SPEC.md §11–21, §34
