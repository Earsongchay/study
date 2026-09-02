# Stage 02 — Types, Variables, and Control Flow

## Goal

Use Go's type system, zero values, constants, loops, and explicit control flow safely.

## English explanation

Every Go variable has a static type and a usable zero value. Declaration style communicates intent: `var` is useful when the zero value matters; `:=` is concise for initialized locals. Conversions are explicit. Go has `if`, `switch`, and one looping construct: `for`.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Variable នីមួយៗមាន static type និង zero value។ `var` ល្អពេលយើងចង់ប្រើ zero value; `:=` សម្រាប់ local variable ដែលមាន initial value។ Go មិន convert type ដោយស្ងាត់ទេ។ Loop ទាំងអស់ប្រើ `for`។

## Zero-value flow

```mermaid
flowchart LR
    D["Declare var"] --> Z["Receive zero value"]
    Z --> V["Validate input"]
    V --> U["Update explicitly"]
    U --> O["Use value"]
```

```go
package booking

import "fmt"

type Status string

const (
	StatusPending   Status = "PENDING"
	StatusConfirmed Status = "CONFIRMED"
)

func PriceLabel(cents int64, currency string) (string, error) {
	if cents < 0 {
		return "", fmt.Errorf("price must be non-negative: %d", cents)
	}
	switch currency {
	case "USD", "KHR":
		return fmt.Sprintf("%d %s", cents, currency), nil
	default:
		return "", fmt.Errorf("unsupported currency %q", currency)
	}
}
```

## Important types

- integers have explicit sizes; use `int` for indexes/counts and domain-sized types deliberately;
- `byte` aliases `uint8`; `rune` aliases `int32` and represents a Unicode code point;
- a string is immutable bytes, not an array of characters;
- constants can be untyped until context gives them a concrete type;
- named types prevent mixing values with the same underlying representation.

```go
for byteIndex, r := range "ខ្មែរ" {
	fmt.Printf("byte=%d rune=%U\n", byteIndex, r)
}
```

## What developers often miss

1. `len(string)` counts bytes, not characters.
2. Floating point is usually wrong for money; store minor units or use a decimal policy.
3. A typed `const` is not a Java enum; validate external strings.
4. `switch` does not fall through unless explicitly requested.
5. A variable declared in an `if` initializer is scoped to the whole `if/else` chain.
6. Shadowing `err` with `:=` can make code use the wrong variable.
7. Integer conversion can truncate; validate before converting untrusted values.

## Exercises

- [ ] Count Unicode code points and grapheme clusters; explain why they differ.
- [ ] Model appointment status as a named string type with validation.
- [ ] Parse a price without using `float64`.

## Interview checks

- What is a zero value and why is it useful?
- Why can `len("ខ្មែរ")` surprise you?
- When would you prefer a named type over a type alias?

