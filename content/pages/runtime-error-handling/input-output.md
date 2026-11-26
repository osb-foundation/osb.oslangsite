# Input and Output

## Core I/O (0.1)

| Statement | Purpose |
|---|---|
| `PRINT expr` | Print one expression; strings concatenated with `+`; trailing newline. |
| `SHOW` | Like `PRINT` without the trailing newline (0.51). |
| `INPUT` | Read a line; always returns `STRING`. |
| `CLEAR` | Clear the screen. |

## Terminal I/O: OSL.CONSOLE (0.7)

Full-screen interactive terminal applications use `OSL.CONSOLE` (screen, cursor, output, colour, input, frames):

- `WIDTH()` `HEIGHT()` `SIZE()` `RESIZED()`
- `SETCURSOR(Row, Col)` `GETCURSOR()` `HIDECURSOR()` `SHOWCURSOR()`
- `CLEAR()` `CLEARLINE()` `CLEARAREA(T, L, B, R)` `WRITE(Row, Col, Text)`
- `COLOR(Fg, Bg)` `RESETCOLOR()`
- `GETKEY()` (blocks) `READKEY()` (non-blocking) `KEYAVAILABLE()`
- `ENTER()` `EXIT()` `ALTERNATE()`
- `BEGINFRAME()` `ENDFRAME()` `FLUSH()`
- `BEEP()`

Terminal coordinates are **1-based**.

## Keyboard event

`GETKEY()` returns a key event object with `KEY` (enum `KEYCODE`), `CHAR` (printable character or `NULL`), `CTRL`, `ALT`, `SHIFT`.

Source: OSLANG-SPEC.md §6, §11.1
