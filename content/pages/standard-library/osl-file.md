# OSL.FILE

Since: 0.4 (as `FILE`), 0.7 (as `OSL.FILE`).

## Namespace functions

| Member | Purpose |
|---|---|
| `EXISTS(path)` | Test whether a path exists. |
| `READ(path)` | Read file contents. |
| `READTEXT(path)` | Read file as text. |
| `WRITE(path, ...)` | Write to a file. |
| `WRITETEXT(path, ...)` | Write text to a file. |
| `APPEND(path, ...)` | Append to a file. |
| `READLINES(path)` | Read file into lines. |
| `WRITELINES(path, ...)` | Write lines to a file. |
| `CREATE(path)` | Create a file. |
| `DELETE(path)` / `DEL(path)` | Delete a file. |
| `COPY(src, dst)` | Copy a file. |
| `MOVE(src, dst)` | Move a file. |
| `RENAME(src, dst)` | Rename a file. |
| `SIZE(path)` | File size. |
| `EXTENSION(path)` | File extension. |
| `NAME(path)` | File name. |
| `DIR(path)` | Directory listing. |
| `OPEN(path)` | Open a file stream. |

## Stream members (`OPEN` result)

| Member | Purpose |
|---|---|
| `READLINE()` | Read a line. |
| `READ()` | Read contents. |
| `WRITE(Text)` | Write text. |
| `EOF()` | End-of-file test. |
| `CLOSE()` | Close the stream. |

## Limitations

- `FILE`/`DIR` delegate I/O to the host; `Osb.Lang` alone implements none of them.
- Streams and paths are host-dependent.

Source: OSLANG-SPEC.md §11.2
