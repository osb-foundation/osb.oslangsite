# Comments

## Forms

| Form | Since | Description |
|---|---|---|
| `REM text` | 0.1 | Full-line remark. |
| `' text` | 0.1 | Apostrophe comment; full-line or trailing. |

## Usage

```osl
REM Calculate the total
VAR total = 10 + 20   ' add the two values
PRINT total
```

## Notes

- In 0.1 a comment occupies a whole line; both implementations also accept a trailing comment after a statement.
- Comments are ignored by the compiler and do not affect program behavior.

Source: OSLANG-SPEC.md §2
