# OSL.CNF

Since: 0.62.

## Purpose

OSB configuration (not a generic format).

## API reference

| Member | Purpose |
|---|---|
| `OSL.CNF.READ(path)` | Read a config file. |
| `OSL.CNF.WRITE(Config, path)` | Write a config to a file. |

On the returned object:

| Member | Purpose |
|---|---|
| `GET(key)` | Get a value. |
| `SET(key, value)` | Set a value. |
| `HAS(key)` | Existence test. |
| `SAVE()` | Save. |
| `DELETE(key)` | Delete a key. |
| `KEYS()` | List keys. |

## Limitations

- `OSL.CNF` has no way to create an empty config (only `READ` produces one).

Source: OSLANG-SPEC.md §11.7
