# OSL.XML

Since: 0.62.

## API reference

| Member | Purpose |
|---|---|
| `OSL.XML.PARSE(Text)` | Parse XML. |
| `OSL.XML.STRINGIFY(Value)` | Stringify to XML. |
| `OSL.XML.READ(path)` | Read XML from a file. |
| `OSL.XML.WRITE(...)` | Write XML to a file. |

## Node members (on parsed nodes)

| Member | Purpose |
|---|---|
| `NAME()` | Node name. |
| `VALUE()` | Node value. |
| `ATTRIBUTES()` | Node attributes. |
| `CHILDREN()` | Child nodes. |
| `CHILD()` | Named child. |
| `HAS()` | Existence test. |

## Limitations

- `OSL.XML` stringification is broken in the reference implementation: `EscapeXml` re-appends original characters instead of entities, so writing text containing `& < > " '` produces invalid XML.

Source: OSLANG-SPEC.md §11.7; OSLANG-GAP.md §2 (0.62)
