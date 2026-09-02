# Stage 04 — Functions, Pointers, and Errors

## Goal

Design small APIs with value/pointer semantics, explicit failures, wrapping, cleanup, and panic boundaries.

## English explanation

Go passes every argument by value. Passing a pointer copies an address, allowing access to the same object. Use pointers when mutation, identity, large-copy avoidance, or optionality is intentional—not automatically for every struct.

Errors are values returned in normal control flow. Wrap errors with `%w` to preserve their chain. Callers inspect identity/type with `errors.Is` and `errors.As`, not message text.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Go pass argument ទាំងអស់ by value។ Pointer ក៏ត្រូវ copy ប៉ុន្តែ address ដែល copy នោះចង្អុលទៅ object ដូចគ្នា។ Error ជា value ដែល function return; `%w` រក្សា cause chain ដើម្បីឱ្យ caller ប្រើ `errors.Is/As`។

## Error flow

```mermaid
flowchart TD
    R["Repository error"] --> W["Service wraps context with %w"]
    W --> M["HTTP layer maps known category"]
    M --> C["Safe client response"]
    W --> L["Detailed internal log"]
```

```go
var ErrNotFound = errors.New("appointment not found")

func (s *Service) Cancel(ctx context.Context, id string) error {
	if id == "" {
		return fmt.Errorf("cancel appointment: empty id")
	}
	if err := s.repo.Cancel(ctx, id); err != nil {
		return fmt.Errorf("cancel appointment %q: %w", id, err)
	}
	return nil
}

if err := service.Cancel(ctx, id); errors.Is(err, ErrNotFound) {
	// map to 404
}
```

Use `defer` immediately after acquiring a resource successfully:

```go
f, err := os.Open(name)
if err != nil { return err }
defer f.Close()
```

## What developers often miss

1. Pointer receivers do not make calls pass-by-reference; the pointer itself is copied.
2. Returning a pointer to a local variable is safe; escape analysis decides its storage.
3. `%v` loses unwrap identity; `%w` preserves one wrapped cause.
4. Compare errors with `errors.Is`, not `==` after wrapping and never by message.
5. `defer` arguments evaluate immediately; deferred closures capture variables.
6. Defers in a long loop wait until the surrounding function returns.
7. `panic` is for broken invariants/unrecoverable programmer errors, not validation or expected I/O failures.
8. Recover only at a boundary that can restore invariants; log stack/context and fail safely.

## Exercises

- [ ] Create a typed validation error and inspect it with `errors.As`.
- [ ] Write value- and pointer-receiver methods and observe copying.
- [ ] Fix a loop that defers thousands of file closes.

## Interview checks

- Is Go pass-by-reference?
- Sentinel versus typed errors?
- When should a service panic?

