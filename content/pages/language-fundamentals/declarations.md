# Declarations

## Declaration forms

| Form | Since | Purpose |
|---|---|---|
| `VAR name` | 0.1 | Declares a local variable. |
| `GLOBAL name` | 0.1 | Declares a global variable. |
| `FUNCTION name(...)` | 0.1 | Declares a function. |
| `END FUNCTION` | 0.1 | Ends a function declaration. |
| `CLASS name` | 0.2 | Declares a class. |
| `END CLASS` | 0.2 / 0.3 | Ends a class declaration. |
| `CONSTRUCTOR(...)` | 0.2 | Declares a class constructor. |
| `ENUM name` | 0.61 | Declares an enum type. |
| `END ENUM` | 0.61 | Ends an enum declaration. |

## Order independence

Declarations are order-independent within a module (0.3). The pipeline is: lexing → parsing → symbol discovery → type resolution → semantic validation → execution. A function may call a function defined later in the same file.

## Functions and classes

Functions and classes are covered in detail in [Functions and Scope](../functions-scope/function-declarations.html) and [Object-Oriented Programming](../object-oriented/objects-classes.md).

Source: OSLANG-SPEC.md §4, §7, §8, §9
