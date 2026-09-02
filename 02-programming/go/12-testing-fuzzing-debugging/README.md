# Stage 12 — Testing, Fuzzing, and Debugging

## Goal

Test risky behavior at the cheapest useful layer and diagnose failures using Go's built-in evidence tools.

## English explanation

Go tests live beside package code in `*_test.go`. Table-driven tests make behavior matrices readable. External test packages (`package foo_test`) verify public APIs; internal tests (`package foo`) can reach unexported details. Prefer behavior-focused fakes over mock-heavy interaction tests.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Go test នៅក្នុង `*_test.go` ជិត code។ Table-driven test ល្អសម្រាប់ cases ច្រើន។ `package foo_test` test public API; `package foo` អាច access private detail។ Test behavior និង risk ជាង mock គ្រប់ function call។

## Test portfolio

```mermaid
flowchart TD
    U["Many unit/domain tests"] --> I["Focused integration tests"]
    I --> C["Contract/component tests"]
    C --> E["Few critical end-to-end tests"]
    F["Fuzz and race tests"] --> U
```

```go
func TestPriceLabel(t *testing.T) {
	t.Parallel()
	tests := []struct {
		name    string
		cents   int64
		wantErr bool
	}{
		{name: "zero is valid", cents: 0},
		{name: "negative rejected", cents: -1, wantErr: true},
	}
	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			t.Parallel()
			_, err := PriceLabel(tt.cents, "USD")
			if (err != nil) != tt.wantErr { t.Fatalf("err=%v", err) }
		})
	}
}
```

Useful commands:

```bash
go test ./...
go test -race ./...
go test -count=100 ./internal/booking
go test -shuffle=on ./...
go test -coverprofile=coverage.out ./...
go test -fuzz=FuzzParse -fuzztime=30s ./...
go test -bench=. -benchmem ./...
```

## What developers often miss

1. Coverage percentage is not risk coverage and is not a quality target alone.
2. Parallel tests must not share mutable globals, environment, ports, or database rows.
3. `t.Cleanup` is safer than manual cleanup scattered after assertions.
4. Compare semantic errors with `errors.Is/As`.
5. Golden files need an explicit review/update process.
6. Fuzz seeds are API examples; preserve minimized regressions.
7. The race detector has significant overhead and sees only executed paths.
8. Flaky tests are correctness signals, often revealing timing or ownership bugs.
9. Use `httptest`, temporary directories, and injected clocks for deterministic boundaries.

## Exercises

- [ ] Add table, integration, fuzz, and benchmark tests to one parser.
- [ ] Run shuffle/count to expose order dependency.
- [ ] Diagnose a hanging test with goroutine stacks and a timeout.

## Interview checks

- Internal versus external test package?
- What can the race detector prove?
- When is a mock worse than a fake?
