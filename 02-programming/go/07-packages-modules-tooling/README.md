# Stage 07 — Packages, Modules, and Tooling

## Goal

Build stable package APIs, control dependencies, and use Go's toolchain as part of design.

## English explanation

Package boundaries are architectural boundaries. Exported names begin with an uppercase letter, but visibility alone does not create a good API. A good package exposes a small coherent surface, hides construction details, avoids import cycles, and is useful without knowing its filesystem history.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Package boundary ជា architecture boundary។ Name ចាប់ផ្តើមដោយ uppercase គឺ exported។ API ល្អត្រូវតូច មានគោលបំណងច្បាស់ លាក់ implementation និងមិនបង្កើត import cycle។

## Recommended service shape

```mermaid
flowchart TD
    CMD["cmd/api"] --> APP["internal/booking"]
    APP --> DB["internal/postgres"]
    APP --> OBS["internal/telemetry"]
    DB --> EXT["database/sql"]
```

```text
service/
├── cmd/api/main.go
├── internal/booking/
├── internal/postgres/
├── migrations/
├── go.mod
└── go.sum
```

Keep `main` as the composition root: load configuration, create infrastructure, wire services, start servers, and shut down. Do not put business rules there.

## Dependency workflow

```bash
go get example.com/module@v1.2.3
go mod tidy
go mod verify
go list -m -u all
go env GOPROXY GOSUMDB GOPRIVATE
```

## What developers often miss

1. Import cycles often reveal confused ownership, not a compiler inconvenience to hack around.
2. Public packages carry compatibility cost; prefer `internal` until reuse is real.
3. `replace` in `go.mod` is useful locally but risky if accidentally committed for private paths.
4. Major module versions v2+ belong in the import/module path.
5. Dependency upgrades require tests and release-note review, not only `tidy`.
6. `init` functions create hidden order and side effects; explicit construction is usually clearer.
7. Build tags create multiple programs; ensure CI compiles relevant combinations.

## Exercises

- [ ] Create `cmd/api` and two `internal` packages with no cycle.
- [ ] Inspect why every indirect dependency exists with `go mod why`.
- [ ] Generate package docs with `go doc` and improve unclear exported APIs.

## Interview checks

- How does Go prevent importing an `internal` package?
- How do you break an import cycle correctly?
- What happens to module paths at v2?

