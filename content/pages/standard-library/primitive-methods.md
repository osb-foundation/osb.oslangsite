# Primitive Methods

Since: 0.4 (extended 0.51).

Methods are called on values: `"abc".TOUPPER()`. Zero-argument methods also read as properties: `arr.FIRST` is `arr.FIRST()`.

## STRING

`TOUPPER()` `TOLOWER()` `TRIM()` `STARTSWITH(v)` `ENDSWITH(v)` `CONTAINS(v)` `INDEXOF(v)` `SUBSTR(start, length)` `REPLACE(old, new)` `SPLIT(sep)` `COUNT()` `ISEMPTY()` `REVERSE()` `TOSTRING()` `PADSTART(len, pad)` `PADEND(len, pad)` `REPEAT(n)` `LEFT(n)` `RIGHT(n)` `FIND(v)` `INSERT(v, pos)` `REMOVE(pos)` `JOIN(sep)`.

## NUMBER

`TOSTRING()` `ABS()` `FLOOR()` `CEIL()` `TRUNC([digits])` `ISINTEGER()` `BETWEEN(min, max)`.

## BOOLEAN

`TOSTRING()` `TOGGLE()`.

## ARRAY

`COUNT()` `FIRST()` `LAST()` `CONTAINS(v)` `INDEXOF(v)` `FINDINDEX(f)` `FOREACH(f)` `ADD(v)` `REMOVE(v)` `CLEAR()` `REVERSE()` `SORT()` `MAP(f)` `FILTER(f)` `ANY(f)` `SOME(f)` `ALL(f)` `REDUCE(f, initial)` `PUSH(v)` `POP()` `FLAT()` `FLATMAP(f)` `JOIN(sep)`.

Arrays stay homogeneous; `SORT()` does not mutate (spec); the kernel port mutates in place — a documented drift.

## Callbacks

Callback-taking methods take a **named function** (0.4). Arrow functions (0.51) and closures work as callbacks too.

## Mutation drift

The mutating methods (`ADD`, `PUSH`, `POP`, `REMOVE`, `CLEAR`, `REVERSE`, `SORT`) change the array they are called on. The host leaves `SORT()` non-mutating and returns a new array; the kernel mutates in place. One of the two should change — this is unresolved spec drift.

Source: OSLANG-SPEC.md §12
