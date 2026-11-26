# Flow-Control Statements

## BREAK / CONTINUE (0.1)

`BREAK` exits the nearest enclosing loop. From 0.61, `BREAK` also exits `SWITCH`.

`CONTINUE` skips to the next iteration of the nearest enclosing loop.

```osl
FOR i = 1 TO 10
    IF i = 5 THEN BREAK
    PRINT i
END
```

## RETURN (0.1)

Returns from a function or method:

```osl
FUNCTION Add(A, B)
    RETURN A + B
END FUNCTION
```

## EXIT (0.7)

`EXIT(Code)` ends the program with the given exit code.

## TRY / CATCH (0.1)

```osl
TRY
    ' risky operation
CATCH ERR
    PRINT ERR   ' ERR holds the error message
END
```

Four error categories are distinguished (lexical, syntax, semantic, runtime). `TRY ... CATCH` catches runtime errors; `ERR` carries the message.

## Summary table

| Statement | Since | Purpose |
|---|---|---|
| `BREAK` | 0.1 | Exit loop; from 0.61 also exit `SWITCH`. |
| `CONTINUE` | 0.1 | Next loop iteration. |
| `RETURN` | 0.1 | Return from a function/method. |
| `EXIT` | 0.7 | End the program. |
| `TRY`/`CATCH` | 0.1 | Catch runtime errors. |

Source: OSLANG-SPEC.md §6
