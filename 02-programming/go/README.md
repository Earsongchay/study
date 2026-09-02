# Go: From Zero to Senior

This course assumes you are already a mid-level developer but have never used Go. It therefore moves quickly through universal programming ideas and slows down around Go-specific behavior: value semantics, slices, interfaces, errors, goroutines, cancellation, tooling, and production design.

Baseline: **Go 1.27+**. Examples prefer the standard library so the ideas transfer to any framework.

Every stage contains:

1. English and Khmer explanations
2. a mental model and Mermaid diagram
3. runnable examples
4. details developers often miss
5. exercises and interview checks

## Learning path

| Stage | Lesson | Outcome |
|---|---|---|
| 00 | [Why Go and its mental model](./00-why-go-and-mental-model/README.md) | Understand compilation, runtime, and Go's design philosophy |
| 01 | [Setup, workspace, and first program](./01-setup-workspace-first-program/README.md) | Install, run, test, format, and build Go |
| 02 | [Types, variables, and control flow](./02-types-variables-control-flow/README.md) | Write safe basic programs and understand zero values |
| 03 | [Arrays, slices, maps, and memory](./03-arrays-slices-maps-memory/README.md) | Reason about backing arrays, aliasing, and map behavior |
| 04 | [Functions, pointers, and errors](./04-functions-pointers-errors/README.md) | Design explicit APIs and error flows |
| 05 | [Structs, methods, and interfaces](./05-structs-methods-interfaces/README.md) | Use composition and consumer-owned interfaces |
| 06 | [Generics, reflection, and code generation](./06-generics-reflection-codegen/README.md) | Choose the least complex abstraction |
| 07 | [Packages, modules, and tooling](./07-packages-modules-tooling/README.md) | Organize maintainable modules and dependencies |
| 08 | [Goroutines, channels, and synchronization](./08-goroutines-channels-sync/README.md) | Build bounded, race-free concurrent work |
| 09 | [Context, cancellation, and graceful shutdown](./09-context-cancellation-shutdown/README.md) | Stop work and services correctly |
| 10 | [I/O, JSON, time, and databases](./10-io-json-time-databases/README.md) | Handle system boundaries safely |
| 11 | [HTTP APIs and middleware](./11-http-apis-middleware/README.md) | Build a production-shaped API with `net/http` |
| 12 | [Testing, fuzzing, and debugging](./12-testing-fuzzing-debugging/README.md) | Test behavior and diagnose with evidence |
| 13 | [Performance, security, and observability](./13-performance-security-observability/README.md) | Measure and harden production services |
| 14 | [Architecture and senior engineering](./14-architecture-senior-engineering/README.md) | Design boundaries, reliability, and delivery |
| 15 | [Capstone and interview preparation](./15-capstone-interview-preparation/README.md) | Prove practical and interview readiness |
| 16 | [Go web frameworks](./16-go-web-frameworks/README.md) | Compare `net/http`, Chi, Gin, Echo, and Fiber responsibly |
| 17 | [`net/http` deep dive](./17-net-http/README.md) | Master Go HTTP servers and clients from first principles |
| 18 | [Chi deep dive](./18-chi/README.md) | Build modular production APIs with Chi and `net/http` |

## Suggested pace

- 60–90 minutes per day, five days per week
- one stage every 3–5 days; stages 08–14 may take a week each
- type every example rather than copy/paste
- run `go test -race ./...` throughout the course
- build the capstone incrementally after stage 04

## Java/TypeScript translation guide

| Familiar idea | Go equivalent | Important difference |
|---|---|---|
| class | struct + methods | no inheritance hierarchy |
| implements | implicit interface satisfaction | no declaration and usually small interfaces |
| exception | returned `error` | expected failures are values |
| async task/thread | goroutine | cheap, but not free and must have an exit path |
| queue/stream | channel | synchronization tool, not a default collection |
| package manager manifest | `go.mod` | minimum Go/toolchain and module graph matter |
| try-with-resources | `defer` | arguments are evaluated when deferred |
| nullable reference | pointer / `(T, bool)` | zero values are central; nil has several forms |

## Definition of done

You are ready for production Go when you can build and explain the capstone, find a race and a goroutine leak, propagate cancellation, model errors intentionally, profile before optimizing, and defend architectural trade-offs.

## Authoritative references

- [A Tour of Go](https://go.dev/tour/)
- [Go language specification](https://go.dev/ref/spec)
- [Effective Go](https://go.dev/doc/effective_go)
- [Go memory model](https://go.dev/ref/mem)
- [Go release history](https://go.dev/doc/devel/release)
- [Standard library](https://pkg.go.dev/std)
