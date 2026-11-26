# Object Identity and Equality (OSLANG 0.8)

## Object identity (0.8 §2)

Managed objects — arrays, class instances, closures, and enum sets — have **logical identity independent of their physical memory representation**.

The specification defines observable identity semantics only. It must not prescribe native pointers, object offsets, handle representation, index-plus-generation implementation, heap layout, allocator strategy, or garbage collection.

> The implementation architecture has separately selected index-plus-generation handles, but that is **not** a language-level requirement, and no program may depend on it.

## Equality by value category (0.8 §3)

| Value category | Equality |
|---|---|
| `NULL` | Equal only to `NULL` |
| Boolean | Value equality |
| Number | Value equality |
| String | Content equality |
| Enum | Enum type and member equality |
| Array | Object identity |
| Class instance | Object identity |
| EnumSet | Object identity |
| Closure | Object identity (0.8 breaking change) |
| KeyEvent | Preserved special-value behavior |

Physical heap allocation does not automatically confer language-level object identity.

## Closure equality — intentional breaking change (0.8 §4)

| | Previous (before 0.8) | OSLANG 0.8 |
|---|---|---|
| Closure compared with itself | Always unequal (non-reflexive) | Equal (reflexive) |
| Two distinct closures | Unequal | Unequal |
| Two closures, identical bodies/captures | Unequal | Unequal (distinct instances) |

This is an intentional compatibility change warranting the 0.8 minor version. Programs relying on the previous non-reflexive behavior may need adjustment.

## Object lifetime (0.8 §7)

Objects referenced by reachable language values remain valid. Unreachable objects may be reclaimed at implementation-defined times. No deterministic reclamation is promised. No finalizers, destructors, weak references, or explicit disposal semantics are introduced.

## Implementation status

Current implementations do **not** yet implement identity-based closure equality. Implementation work is required to bring runtimes into compliance. The behavior is documented as specified; it is not assumed to be implemented.

## Migration from 0.73

- Equality of `NULL`, booleans, numbers, strings, enums, arrays, class instances, enum sets is unchanged.
- A closure compared with itself now returns `TRUE` where it previously returned `FALSE`.
- Two distinct closures with identical bodies and captures still compare `FALSE`.

Source: OSLANG-0.8-SPEC §2–4, §7, §9–10; OSLANG-SPEC.md §17
