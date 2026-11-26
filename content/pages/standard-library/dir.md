# DIR

Since: 0.4 (still bare in 0.61).

## API reference

| Member | Purpose |
|---|---|
| `EXISTS(path)` | Test whether a directory exists. |
| `CREATE(path)` | Create a directory. |
| `DELETE(path)` | Delete a directory. |
| `LIST(path)` | List directory entries. |
| `FILES(path)` | List files. |
| `DIRS(path)` | List subdirectories. |
| `CURRENT()` | Current directory. |
| `CHANGE(path)` | Change directory. |
| `RENAME(src, dst)` | Rename a directory. |
| `COPY(src, dst)` | Copy a directory. |

## Limitations

- `DIR` is host-provided; the kernel port does not implement it.

Source: OSLANG-SPEC.md §11.3
