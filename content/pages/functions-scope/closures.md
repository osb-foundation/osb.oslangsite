# Closures and Capture Semantics

## Arrow functions create closures

Arrow functions (0.51) capture their enclosing scope:

```osl
FUNCTION MakeAdder(X)
    RETURN Y => X + Y
END FUNCTION

VAR add5 = MakeAdder(5)
PRINT add5(3)   ' 8
```

## Closure capture semantics (0.8, preserved from 0.51)

| Rule | Meaning |
|---|---|
| Captured primitives | Copied into the closure environment. |
| Captured object references | Preserve identity; alias the same object. |
| Shared environment | Multiple closures share an environment only when given the same capture array. |
| Same lexical scope | Closures created in the same scope must **not** be assumed to share a mutable environment. |
| Outliving scope | Captured values remain usable after the original scope exits. |
| Recursion | Recursive function declarations remain supported. |

> **Note:** Do not generalize beyond the available characterization evidence.

## Closure equality (0.8 breaking change)

Closures compare by object identity:
- A closure equals itself (reflexive — new in 0.8).
- Distinct closures are unequal, even with identical bodies and captured values.

Previous behavior (before 0.8): closures always compared unequal, including a closure compared with itself.

> **Important:** Current implementations do not yet implement identity-based closure equality. Implementation work is required to bring runtimes into compliance. Document the behavior as specified; do not assume it is implemented.

Source: OSLANG-0.8-SPEC.md §4–5; OSLANG-SPEC.md §5, §17
