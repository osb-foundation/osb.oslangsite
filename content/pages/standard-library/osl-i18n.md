# OSL.I18N

Since: 0.6.

## API reference

| Member | Purpose |
|---|---|
| `GET(Key, …)` | Get a translation (positional `{0}` placeholders). |
| `HAS(Key)` | Test whether a key exists. |
| `KEYS()` | List all keys. |
| `LANGUAGE()` | Current language. |
| `SETLANGUAGE(Lang)` | Set current language. |
| `LANGUAGES()` | List loaded languages. |
| `LOAD(Path)` | Load a resource file. |
| `LOADLANGUAGE(Lang, Path)` | Load a language from a file. |
| `RELOAD(Lang?)` | Reload. |
| `UNLOAD(Lang)` | Unload a language. |
| `DEFAULT()` | Default language. |
| `SETDEFAULT(Lang)` | Set default language. |
| `SETFALLBACK(Lang)` | Set fallback language. |

## Resource files

`.I18N` files are UTF-8 `key=value` with `#` comments and `{0}` positional placeholders.

- A missing translation returns the key itself (not an error).
- Exactly one explicit fallback language; no parent-locale fallback.

## Limitations

- `I18nNamespace.Call` accepts a `basePath` the interpreter never supplies, so only the process base directory is searched (host wiring gap).

Source: OSLANG-SPEC.md §11.6; OSLANG-GAP.md §2 (0.6)
