# Expressions

An expression is a combination of literals, variables, operators, and function calls that produces a value. OSLANG expressions include:

- Literals (`42`, `"hi"`, `TRUE`, `NULL`)
- Variable references
- Arithmetic (`+ - * / % MOD **`)
- Comparison (`= <> < <= > >=`)
- Logical (`AND OR NOT`)
- Assignment (`=`, `+=`)
- Method calls (`"abc".TOUPPER()`)
- Function calls (`ADD(1, 2)`)
- Arrow functions (`X => X * 2`)

A named function is a first-class value and can be passed as a callback argument of collection methods (0.4); anonymous functions were explicitly out of scope.

Source: OSLANG-SPEC.md §5
