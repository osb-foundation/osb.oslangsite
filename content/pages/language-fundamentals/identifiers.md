# Identifiers

## Naming

Identifiers name variables, functions, classes, enums, properties, and parameters. OSLANG is case-insensitive, so `Name`, `NAME`, and `name` refer to the same identifier.

## Keywords used as names

OSLANG keywords are ordinary words in the source, so a keyword may be used as a name in most positions:

- **As a member:** `arr.CLEAR()`, `obj.SHOW()`, `POINT.STEP`.
- **As a declaration name:** `CLASS BASE`, `FUNCTION PRINT()`.
- **As a variable:** `STEP = 2` inside a constructor assigns a field called `STEP`.

## Reserved block keywords

The block-structure keywords are reserved because they delimit blocks and must stay reserved: `END`, `ELSE`, `ELIF`, `THEN`, `CASE`, `DEFAULT`, `CATCH`.

## Identifier resolution order (0.73)

When a bare identifier is read, OSLANG resolves it in this order (first match wins):

1. Current local scope (locals and parameters)
2. Current class properties (implicit `ME`)
3. Global variables
4. Enum types
5. Functions
6. Classes and interfaces

Explicit references such as `ME.NAME` bypass this implicit search. Because the order is total, ordinary name collisions never raise an ambiguous-reference error — the higher-priority scope simply wins.

Source: OSLANG-SPEC.md §2.1, §4; OSLANG-0.73-SPEC.md §11–21
