# Stage 06 — Generics, Reflection, and Code Generation

## Goal

Choose among concrete code, interfaces, generics, reflection, and generation without overengineering.

## English explanation

Generics express algorithms and containers whose behavior is identical across a family of types. Interfaces express runtime behavior. Reflection inspects runtime types but loses ordinary compile-time clarity. Code generation trades build complexity for explicit generated code.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Generic ល្អសម្រាប់ algorithm/container ដែល logic ដូចគ្នា តែ type ខុស។ Interface សម្រាប់ behavior នៅ runtime។ Reflection មើល type នៅ runtime ប៉ុន្តែពិបាកអាន និងមាន error យឺត។ Code generation បង្កើត code ជាមុន ហើយត្រូវគ្រប់គ្រង tooling។

## Abstraction ladder

```mermaid
flowchart TD
    C["Concrete code"] -->|"real repetition"| I["Small interface"]
    C -->|"same algorithm across types"| G["Generic"]
    G -->|"runtime shape required"| R["Reflection"]
    R -->|"stable repetitive schema"| CG["Code generation"]
```

```go
type Number interface {
	~int | ~int64 | ~float64
}

func Sum[T Number](values []T) T {
	var total T
	for _, value := range values {
		total += value
	}
	return total
}
```

`~int` includes named types whose underlying type is `int`. Constraints describe permitted operations; they do not provide runtime objects.

## What developers often miss

1. Generics do not replace interfaces; they solve different polymorphism problems.
2. Start concrete and abstract after evidence; duplicated two-line loops may be clearer.
3. Type parameters cannot express every method relationship developers expect from Java.
4. Reflection failures move feedback from compile time to runtime.
5. Generated code must be reproducible and checked in or reliably generated in CI.
6. A generic repository often hides domain-specific queries and transaction needs.

## Exercises

- [ ] Implement generic `Map` and `Filter`, then decide whether they improve a real call site.
- [ ] Write a constraint accepting a named `int64` domain type.
- [ ] Compare an interface-based formatter with a generic collection algorithm.

## Interview checks

- Generics versus interfaces?
- What does `~` mean in a constraint?
- When is reflection justified?

