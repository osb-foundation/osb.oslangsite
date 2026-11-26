# Strings and Escaping

## String literals

Strings are Unicode text enclosed in double quotes.

```osl
VAR greeting = "Hello, world"
```

## Escapes (0.61)

| Escape | Meaning |
|---|---|
| `\n` | Newline |
| `\t` | Tab |
| `\\` | Literal backslash |

An unknown escape is invalid.

## Multiline strings (0.61)

Triple quotes span multiple lines, with common indentation stripped:

```osl
VAR poem = """
    First line
    Second line
    Third line
"""
```

## Interpolation (0.61)

Embed expressions inside strings with `${...}`:

```osl
VAR name = "Ada"
VAR age = 30
PRINT "x = ${name} is ${age} years old"
```

Expressions and method calls are allowed inside interpolation holes. Escape a literal `${` as `\${`. Interpolation works inside multiline strings too.

Source: OSLANG-SPEC.md §13; OSLANG-0.61-SPEC.md
