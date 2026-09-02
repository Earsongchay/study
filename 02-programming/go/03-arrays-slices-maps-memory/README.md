# Stage 03 — Arrays, Slices, Maps, and Memory

## Goal

Understand Go's most important memory-sharing traps: slice backing arrays, map mutation, copying, and capacity.

## English explanation

An array owns a fixed number of elements and its length is part of its type. A slice is a small descriptor—pointer, length, capacity—over a backing array. Copying a slice copies the descriptor, not its elements. A map is a runtime-managed reference-like data structure and is unsafe for concurrent writes without synchronization.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Array មានទំហំថេរ ហើយ length ជាផ្នែកនៃ type។ Slice មិនកាន់ elements ដោយខ្លួនឯងទេ; វាមាន pointer, length និង capacity ដែលចង្អុលទៅ backing array។ Copy slice គឺ copy header ប៉ុណ្ណោះ ដូច្នេះ slices អាច share data។ Map ក៏ share state ហើយ concurrent write ត្រូវ synchronize។

## Slice anatomy

```mermaid
flowchart TD
    S1["slice A: ptr len=2 cap=4"] --> BA["backing array: A B C D"]
    S2["slice B: ptr len=3 cap=3"] --> BA
    AP["append"] -->|"capacity available"| BA
    AP -->|"capacity exceeded"| NB["new backing array"]
```

```go
base := []string{"A", "B", "C", "D"}
a := base[:2]
b := base[1:4]
a[1] = "changed" // b[0] also changes

independent := append([]string(nil), a...)
independent[0] = "safe copy"
```

## Nil versus empty

```go
var nilSlice []string       // nil, len 0
emptySlice := []string{}    // non-nil, len 0
```

Both can be ranged over and appended to. They may encode differently in JSON (`null` versus `[]`), so API contracts must choose deliberately.

Map lookup should use the comma-ok form when zero could also be a stored value:

```go
count, exists := counts["doctor-1"]
```

## What developers often miss

1. `append` may reuse or replace the backing array; always use its returned slice.
2. Returning a slice/map field may expose internal mutable state.
3. A subslice can retain a huge backing array and keep memory alive.
4. Map iteration order is unspecified; never depend on it for output or tests.
5. Reading a missing map key returns the value type's zero value.
6. A nil map can be read but assignment panics.
7. `copy` is shallow for elements containing pointers, slices, or maps.
8. Preallocation is useful only when an estimate is credible; measure hot paths.

## Exercises

- [ ] Write `CloneStrings` and prove mutation isolation with a test.
- [ ] Demonstrate an `append` that changes the original array and one that reallocates.
- [ ] Return deterministic map output by sorting keys.

## Interview checks

- What are slice length and capacity?
- Why can appending in a helper unexpectedly mutate the caller's data?
- Nil slice versus empty slice in memory and JSON?

