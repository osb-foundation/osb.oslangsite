# Literals

## Literal forms

| Literal | Form | Type | Since |
|---|---|---|---|
| `NULL` | `NULL` | NULL | 0.1 |
| Boolean | `TRUE` / `FALSE` | BOOLEAN | 0.1 |
| Number | `42`, `3.14`, `-7` | NUMBER | 0.1 |
| String | `"hello"`, `'...'` | STRING | 0.1 |

## Numbers

OSLANG has **one numeric type** (`NUMBER`). Integer syntax is allowed; the underlying representation is floating point where the host needs it.

```osl
VAR x = 10
VAR y = 3.14
VAR z = -7
```

## Strings

String literals use double quotes. See [Strings and Escaping](strings-escaping.md) for escapes, multiline strings, and interpolation.

## Booleans and NULL

`TRUE` and `FALSE` are boolean literals. `NULL` represents the absence of a value and is assignable to any type.

Source: OSLANG-SPEC.md §3
