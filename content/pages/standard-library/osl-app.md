# OSL.APP

Since: 0.7.

## API reference

| Member | Purpose |
|---|---|
| `ARGS` | Read-only command-line argument array (global and `OSL.APP.ARGS`). |
| `NAME()` | Application name. |
| `EXIT(Code)` | End the program with the given exit code. |

## Notes

- `EXIT()` is not implemented in the reference implementation (`Osb.Lang`); the kernel has `OSL.APP.EXIT` but the host relies on the app.

Source: OSLANG-SPEC.md §11.8; OSLANG-GAP.md §2 (0.7)
