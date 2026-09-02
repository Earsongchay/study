# Stage 00 — Why Go and Its Mental Model

## Goal

Understand what Go is, how source becomes a running process, and why Go code looks simpler than Java or TypeScript.

## English explanation

Go is a statically typed, compiled language designed for readable systems and network software. The compiler catches type errors, creates a native executable, and the Go runtime inside that executable manages goroutines, garbage collection, stacks, and scheduling.

Go deliberately has a small language. It favors composition over inheritance, explicit errors over exceptions, and strong built-in tooling over many competing project conventions. “Simple” does not mean “easy”: concurrency ownership, cancellation, memory aliasing, and API design still require senior judgment.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Go ជា statically typed និង compiled language។ Compiler ពិនិត្យ type ហើយបង្កើត native executable។ ក្នុង executable មាន Go runtime ដែលគ្រប់គ្រង goroutine, garbage collection, stack និង scheduler។ Go ចង់ឱ្យ code តូច ច្បាស់ និងអានងាយ៖ composition ជំនួស inheritance ហើយ error ត្រូវបាន return ជា value។

## How a Go program runs

```mermaid
flowchart TD
    S[".go source"] --> C["Compiler checks types"]
    C --> L["Link packages and runtime"]
    L --> B["Native executable"]
    B --> OS["Operating system process"]
    OS --> R["Go runtime schedules goroutines"]
```

`go run` still compiles; it only hides the temporary binary. `go build` produces a reusable executable. Most Go programs do not need a Go installation on the target machine, although OS/architecture and cgo can affect portability.

## First mental model

```go
package main

import "fmt"

func main() {
	message := "Hello, Go"
	fmt.Println(message)
}
```

- `package main` marks an executable package.
- `main.main` is its entry point.
- imports are explicit and unused imports fail compilation.
- `:=` declares and infers a local variable; it is not dynamic typing.

## What developers often miss

1. Go is not “Java with shorter syntax”; inheritance-heavy designs translate badly.
2. The runtime exists even though deployment commonly uses one binary.
3. Goroutines are concurrent tasks, not guaranteed OS threads or parallel execution.
4. Garbage collection removes manual frees, not resource ownership; files and response bodies still need closing.
5. Compilation safety does not validate JSON, environment variables, or database rows.
6. Idiomatic Go values clarity over clever abstraction.

## Exercises

- [ ] Install Go and explain `go run` versus `go build`.
- [ ] Change the program to print your Go version using `runtime.Version()`.
- [ ] Predict the compiler error after removing `fmt.Println` but keeping the import.

## Interview checks

- What work belongs to the compiler, runtime, and operating system?
- Why can a compiled Go program still have a runtime?
- Which design habits from Java should you avoid copying directly?

