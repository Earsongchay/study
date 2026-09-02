# Lesson 03 — Modular API Architecture

## Goal

Divide a large Chi API by business capability without coupling domain logic to folders or routers.

## English explanation

Each feature can expose a router constructor returning `http.Handler`. The composition root mounts those handlers and supplies dependencies. This gives every capability a clear transport entry point while preserving ordinary Go package boundaries.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Feature នីមួយៗអាចមាន router constructor ដែល return `http.Handler`។ `main` create dependency ហើយ mount feature routers។ វាបែងចែក API តាម business capability ដូចជា appointment, patient និង doctor។

## Modular structure

```mermaid
flowchart TD
    MAIN["cmd/api composition root"] --> ROOT["root Chi router"]
    ROOT --> AR["appointment HTTP router"]
    ROOT --> PR["patient HTTP router"]
    AR --> AS["appointment service"]
    PR --> PS["patient service"]
    AS --> PORT["small persistence port"]
    DB["Postgres adapter"] --> PORT
```

```text
internal/
├── appointment/
│   ├── service.go
│   ├── model.go
│   └── httpapi/
│       ├── routes.go
│       └── handler.go
├── patient/
│   └── ...
├── platformhttp/
│   ├── json.go
│   └── problem.go
└── postgres/
```

```go
func AppointmentRoutes(h *Handler) http.Handler {
	r := chi.NewRouter()
	r.Get("/", h.List)
	r.Post("/", h.Create)
	r.Get("/{appointmentID}", h.Get)
	return r
}

root.Mount("/api/v1/appointments", appointmenthttp.AppointmentRoutes(h))
```

Shared HTTP helpers should be transport-specific and small. Do not move all business logic into a giant `common` package. Cross-feature workflows belong to an application coordinator or clearly owned capability, not router middleware.

## Dependency direction

- handler depends on application service interface or concrete service;
- application service depends on domain and small outbound ports;
- infrastructure implements ports;
- domain never imports Chi or `net/http`;
- `main` knows concrete adapters and wires everything.

## What developers often miss

1. One router file per endpoint creates fragmentation without a meaningful boundary.
2. Feature modules should expose a small constructor, not their internal handler fields.
3. Returning `http.Handler` hides router choice and simplifies composition.
4. A shared `utils` package becomes uncontrolled coupling; use focused packages.
5. Cross-feature database transactions need explicit ownership; HTTP routes do not solve it.
6. Import cycles indicate confused boundaries—move abstractions toward consumers or extract a stable domain concept.
7. Do not create interfaces solely to match layers; create them where substitution or boundary isolation is real.

## Exercises

- [ ] Divide the booking API into doctor, patient, availability, and appointment capabilities.
- [ ] Enforce that domain packages cannot import HTTP packages.
- [ ] Design one cross-capability booking use case and choose its owner.

## Interview checks

- How do you organize a large Chi project?
- Why return `http.Handler` from feature routes?
- Where does a cross-feature transaction belong?

