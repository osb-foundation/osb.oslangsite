# Runtime Behavior

## Object lifetime (0.8 §7)

Objects referenced by reachable language values must remain valid. Unreachable objects may be reclaimed at implementation-defined times. **The language does not promise deterministic reclamation.**

No finalizers, destructors, weak references, or explicit disposal semantics are introduced.

## No prescribed memory strategy

The specification does not prescribe garbage collection, reference counting, arenas, or any other physical memory strategy. The implementation may use index-plus-generation handles, but that is not a language-level requirement.

## Assignment preserves identity

Assignment and parameter passing preserve object identity for managed objects; mutations are observable through aliases.

## Implementation status

The `osb.oslang` reference implementation is currently at version `0.72` and does not yet implement identity-based closure equality. The new engine is under phased delivery; `OSLANG.EXE` does not exist yet.

See [Prerequisites](prerequisites.md) and [Execution Model](execution-model.md).

Source: OSLANG-0.8-SPEC §7; OSLANG-SPEC.md §17
