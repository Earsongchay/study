# Stage 01 — Setup, Workspace, and First Program

## Goal

Create a module, understand its files, and use the standard development loop.

## English explanation

A module is a versioned collection of packages identified by the path in `go.mod`. A package is a directory of Go files compiled together. A command is a `package main`; reusable code uses another package name.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Module គឺជាក្រុម package ដែលមាន version និងមាន identity ក្នុង `go.mod`។ Package គឺ Go files នៅក្នុង directory ដូចគ្នាដែល compile ជាមួយគ្នា។ `package main` បង្កើត executable; package ផ្សេងៗសម្រាប់ reuse។

## Workspace model

```mermaid
flowchart TD
    M["go.mod: module identity"] --> P1["cmd/hello: package main"]
    M --> P2["internal/greeting: reusable package"]
    P1 --> P2
    T["*_test.go"] --> P2
```

## Build it

```bash
mkdir hello-go && cd hello-go
go mod init example.com/hello-go
go fmt ./...
go test ./...
go vet ./...
go run ./cmd/hello
go build -o bin/hello ./cmd/hello
```

```go
// cmd/hello/main.go
package main

import "fmt"

func main() {
	fmt.Println("សួស្តី Go")
}
```

`go.mod` should declare the module path and the Go language/toolchain baseline. `go.sum` records cryptographic checksums for downloaded module content; it is normally committed.

## Essential commands

| Command | Purpose |
|---|---|
| `go fmt ./...` | canonical formatting |
| `go test ./...` | compile and test packages |
| `go test -race ./...` | detect executed data races |
| `go vet ./...` | suspicious construct analysis |
| `go mod tidy` | align module requirements with imports |
| `go list -m all` | inspect module graph |
| `go env` | inspect effective toolchain configuration |

## What developers often miss

1. The module path is an import identity; it does not have to be downloaded immediately from that URL.
2. Package names describe what they provide; avoid generic `utils`, `helpers`, and `common` packages.
3. `internal/` is compiler-enforced visibility across directory trees.
4. `go mod tidy` may add dependencies used only by tests or platform-specific files.
5. Do not edit `go.sum` manually or treat it as a lock file identical to npm's.
6. Pin the Go version in CI and containers; “works locally” may be a toolchain mismatch.

## Exercises

- [ ] Create `internal/greeting` with `func Hello(name string) string`.
- [ ] Add a table-driven test.
- [ ] Cross-compile with `GOOS=linux GOARCH=amd64 go build ./cmd/hello`.

## Interview checks

- Module versus package versus command?
- Why commit `go.sum`?
- What does `internal` protect?

