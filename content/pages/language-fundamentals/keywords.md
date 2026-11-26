# Keywords

The complete keyword set, with the version that introduced each:

| Group | Keywords |
|---|---|
| Control flow (0.1) | `IF` `THEN` `ELIF` `ELSE` `END` `FOR` `TO` `STEP` `WHILE` `DO` `BREAK` `CONTINUE` |
| Declarations (0.1/0.2) | `FUNCTION` `END FUNCTION` `VAR` `GLOBAL` `RETURN` `CLASS` `END CLASS` `CONSTRUCTOR` `PUBLIC` `PRIVATE` `PROTECTED` `ME` `NEW` |
| Values (0.1) | `TRUE` `FALSE` `NULL` |
| Operators (0.1/0.51) | `AND` `OR` `NOT` `MOD` |
| Built-ins (0.1) | `PRINT` `INPUT` `CLEAR` `STR` `NUMBER` `BOOL` `SQRT` `ABS` `POW` `FLOOR` `CEIL` `COUNT` `TYPEOF` |
| Modules (0.3/0.6) | `USING` |
| Statements (0.3/0.61) | `SWITCH` `CASE` `DEFAULT` |
| Objects (0.3) | `EVENT` `ON` `END ON` `RAISE` `VIRTUAL` `OVERRIDE` `EXTENDS` `THIS` |
| Types (0.61) | `ENUM` `END ENUM` |
| Output (0.51) | `SHOW` |
| Interfaces (0.2) | `INTERFACE` `END INTERFACE` |

## Notes

- `SQRT`/`ABS`/`POW`/`FLOOR`/`CEIL` were **removed as global functions in 0.4** in favor of `MATH.*`; the keywords remain listed for history only.
- Keywords are words, not reserved identifiers — except the block-structure keywords `END`, `ELSE`, `ELIF`, `THEN`, `CASE`, `DEFAULT`, `CATCH`, which must stay reserved.

Source: OSLANG-SPEC.md §2.1
