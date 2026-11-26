# Lexical Structure

## Case sensitivity

OSLANG is **case-insensitive everywhere**: keywords, identifiers, enum members, and property names.

```osl
PRINT "hi"
Print "hi"
print "hi"
```

These are identical tokens.

## Line orientation

A statement ends at the end of the line. **`;` is not a statement terminator.**

```osl
VAR x = 10
VAR y = 20
```

Both statements above are complete; no semicolon is needed.

## Comments

Two comment forms exist (0.1):

- `REM ...` — a remark occupying a line.
- `' ...` — an apostrophe comment.

In 0.1 a comment occupies a whole line; implementations also accept a trailing comment after a statement.

```osl
VAR x = 10   ' this is a trailing comment
REM this is a full-line comment
```

Source: OSLANG-SPEC.md §2
