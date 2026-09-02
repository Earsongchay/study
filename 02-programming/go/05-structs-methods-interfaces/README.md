# Stage 05 — Structs, Methods, and Interfaces

## Goal

Model behavior through composition, method sets, implicit interfaces, and deliberate dependency boundaries.

## English explanation

Structs group data; methods attach behavior to a named type. Embedding promotes fields/methods but is composition, not inheritance. An interface describes behavior and is satisfied implicitly. Small interfaces should usually live near the consumer so implementations do not depend on an abstraction they do not need.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Struct ផ្ទុក data ហើយ method ភ្ជាប់ behavior ទៅ named type។ Embedding ជា composition មិនមែន inheritance។ Interface ត្រូវបាន implement ដោយស្វ័យប្រវត្តិ បើ method set ត្រូវគ្នា។ Interface តូចៗគួរនៅខាង consumer។

## Dependency direction

```mermaid
flowchart LR
    H["HTTP handler"] --> S["Booking service"]
    S --> I["AppointmentStore interface"]
    PG["Postgres store"] --> I
    F["Fake store"] --> I
```

```go
type AppointmentStore interface {
	FindByID(context.Context, string) (Appointment, error)
}

type BookingService struct {
	store AppointmentStore
}

func NewBookingService(store AppointmentStore) *BookingService {
	if store == nil { panic("nil AppointmentStore") }
	return &BookingService{store: store}
}
```

## The nil-interface trap

An interface value conceptually contains a dynamic type and dynamic value. It is nil only when both are absent.

```go
var p *MyError = nil
var err error = p
fmt.Println(err == nil) // false: dynamic type exists
```

Avoid returning typed nil pointers as interfaces.

## What developers often miss

1. Accept interfaces, but do not blindly return interfaces; concrete returns preserve capability.
2. A value type's method set differs from its pointer type's method set.
3. Embedding can accidentally expose methods as public API.
4. Huge “repository interfaces” create coupling and painful fakes.
5. Interfaces are not required for every struct; introduce them at real substitution boundaries.
6. Type assertions can panic; use `v, ok := x.(T)` at uncertain boundaries.
7. Compile-time assertions such as `var _ Store = (*PostgresStore)(nil)` document intent.

## Exercises

- [ ] Build an in-memory store satisfying a two-method consumer interface.
- [ ] Reproduce and fix the typed-nil error bug.
- [ ] Replace an inheritance design with embedded focused collaborators.

## Interview checks

- How does implicit interface satisfaction change architecture?
- Pointer receiver method set versus value receiver method set?
- Why should interfaces often belong to consumers?

