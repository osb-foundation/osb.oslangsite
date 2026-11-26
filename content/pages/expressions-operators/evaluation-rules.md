# Evaluation Rules

## Short-circuit AND/OR

`AND` and `OR` evaluate left to right and stop as soon as the result is determined.

## Method chaining

Method chaining works on any expression returning a value:

```osl
"abc".TOUPPER().TRIM()
```

## First-class named functions

A named function is a first-class value and can be passed as the callback argument of collection methods (0.4). Anonymous functions were explicitly out of scope; arrow functions (0.51) are the inline alternative.

## Arrow functions

Arrow functions (0.51): `X => X * 2`, `(A, B) => A + B`, `X => ... END` for a block body. Arrow functions capture their enclosing scope (closures).

## Evaluation order

OSLANG does not specify a general left-to-right evaluation order for all operands beyond short-circuit `AND`/`OR`. Do not write programs that depend on operand evaluation order beyond what the specification guarantees.

Source: OSLANG-SPEC.md §5
