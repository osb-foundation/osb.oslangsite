# Composite Types

| Type | Since | Description |
|---|---|---|
| `ARRAY` | 0.1 | Homogeneous (`ARRAY<STRING>`). Nested arrays allowed from 0.51. |
| `OBJECT` | 0.2 | Class instance. |
| `ENUM` | 0.61 | Value with `NAME()`/`VALUE()`/`TOSTRING()`. Numeric or string members. |
| `DATE` | 0.5 | Calendar date (`YEAR`/`MONTH`/`DAY`). |
| `TIME` | 0.5 | Time of day. |
| Key event | 0.7 | Object with `KEY`, `CHAR`, `CTRL`, `ALT`, `SHIFT`. |
| `SIZE`, `CURSOR` | 0.7 | Returned by `OSL.CONSOLE.SIZE()` / `GETCURSOR()`. |

## Enum sets (0.61)

Enum values combine with `\|` into an **enum set**:

```osl
Permissions = PERMISSION.READ | PERMISSION.WRITE
```

Enum sets are immutable and offer `CONTAINS()`, `COUNT()`, `FOREACH()`.

## KeyEvent

`KeyEvent` is a special opaque value with `KEY` (enum `KEYCODE`), `CHAR` (printable character or `NULL`), `CTRL`, `ALT`, `SHIFT`. It is **not** automatically a managed language object merely because the current implementation uses a heap reference.

Source: OSLANG-SPEC.md §3, §9
