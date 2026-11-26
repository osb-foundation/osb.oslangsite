# OSL.CONSOLE

Since: 0.7 (keyboard enum typed in 0.72, renamed to `KEYCODE` in 0.73).

Terminal coordinates are **1-based**.

## API reference

| Group | Members | Purpose |
|---|---|---|
| Size | `WIDTH()` `HEIGHT()` `SIZE()` `RESIZED()` | Console geometry. |
| Cursor | `SETCURSOR(Row, Col)` `GETCURSOR()` `HIDECURSOR()` `SHOWCURSOR()` | Cursor positioning and visibility. |
| Output | `CLEAR()` `CLEARLINE()` `CLEARLINE(Row)` `CLEARAREA(T,L,B,R)` `WRITE(Row, Col, Text)` | Screen output. |
| Colour | `COLOR(Fg, Bg)` `RESETCOLOR()` + `BLACK` `BLUE` `GREEN` `CYAN` `RED` `MAGENTA` `YELLOW` `WHITE` and `BRIGHT_*` variants | Text colour. |
| Input | `GETKEY()` `READKEY()` `KEYAVAILABLE()` | Keyboard input. |
| Screen modes | `ENTER()` `EXIT()` `ALTERNATE(TRUE\|FALSE)` | Alternate screen buffer. |
| Frames | `BEGINFRAME()` `ENDFRAME()` `FLUSH()` | Frame buffering. |
| Misc | `BEEP()` | Beep. |

## Keyboard event

`GETKEY()` blocks and returns a key event object:

| Property | Type | Meaning |
|---|---|---|
| `KEY` | `KEYCODE` enum | The physical/logical key. |
| `CHAR` | STRING or NULL | Printable character, or NULL. |
| `CTRL` | BOOLEAN | Ctrl modifier. |
| `ALT` | BOOLEAN | Alt modifier. |
| `SHIFT` | BOOLEAN | Shift modifier. |

For printable keys, `KEY` is `KEYCODE.UNKNOWN`; use `Key.CHAR <> NULL` to distinguish printable from special.

## Legacy key constants (0.73)

`OSL.CONSOLE.ESC`, `UP`, `DOWN`, etc. now return `KEYCODE` enum values instead of strings, and are interchangeable with `KEYCODE.*` members.

```osl
IF Key.KEY = OSL.CONSOLE.ESC THEN   ' equivalent to KEYCODE.ESC
    EXIT()
END
```

## Example

```osl
USING OSL.CONSOLE

FUNCTION MAIN()
    OSL.CONSOLE.ENTER()
    OSL.CONSOLE.HIDECURSOR()
    TRY
        WHILE TRUE
            Key = OSL.CONSOLE.GETKEY()
            IF Key.KEY = KEYCODE.ESC THEN
                EXIT()
            END
        END
    CATCH ERR
        OSL.CONSOLE.SHOWCURSOR()
        OSL.CONSOLE.EXIT()
        PRINT ERR
    END
END
```

> **Implementation note:** `OSL.CONSOLE` is host-provided; `Osb.Lang` standalone ships no console. The kernel port implements only 6 of 26 members.

Source: OSLANG-SPEC.md §11.1; OSLANG-0.73-SPEC §9; OSLANG-GAP.md §2 (0.7)
