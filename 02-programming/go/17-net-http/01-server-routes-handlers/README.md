# Lesson 01 — Server, Routes, and Handlers

## Goal

Configure an explicit server, register modern routes, and understand route precedence.

## English explanation

`http.Server` owns listener behavior, timeouts, connection state, and shutdown. `http.ServeMux` maps request patterns to handlers. Modern patterns can contain a method, optional host, path literals, single-segment wildcards, and a trailing multi-segment wildcard.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

`http.Server` គ្រប់គ្រង listener, timeout, connection និង shutdown។ `ServeMux` ផ្គូផ្គង request ទៅ handler។ Route ថ្មីអាចមាន HTTP method និង wildcard ដូចជា `{id}`។

## Router structure

```mermaid
flowchart TD
    S["http.Server"] --> M["ServeMux"]
    M --> H1["GET /appointments/{id}"]
    M --> H2["POST /appointments"]
    M --> H3["GET /assets/{path...}"]
```

```go
func routes(h *Handler) http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /appointments/{id}", h.GetAppointment)
	mux.HandleFunc("POST /appointments", h.CreateAppointment)
	mux.Handle("GET /assets/", http.StripPrefix("/assets/", http.FileServer(http.Dir("./public"))))
	return mux
}

server := &http.Server{
	Addr:              ":8080",
	Handler:           routes(handler),
	ReadHeaderTimeout: 5 * time.Second,
	ReadTimeout:       15 * time.Second,
	WriteTimeout:      30 * time.Second,
	IdleTimeout:       60 * time.Second,
}
```

Use `r.PathValue("id")` for a wildcard. A `GET` pattern also accepts `HEAD`. A more specific pattern wins regardless of registration order. Conflicting patterns that cannot be ordered by specificity cause a panic at registration, normally exposing the problem during startup or tests.

## Handler styles

```go
type Handler struct { bookings *BookingService }

func (h *Handler) GetAppointment(w http.ResponseWriter, r *http.Request) {}
```

Method handlers make dependencies explicit. Avoid package-global services and the global default mux in production applications; explicit construction makes tests and multiple servers easier.

## What developers often miss

1. Passing `nil` to `ListenAndServe` uses the global `DefaultServeMux`, which hidden imports can modify.
2. `:8080` listens on all available interfaces, not only localhost.
3. `GET` also matches `HEAD`; response behavior still must be correct.
4. A path ending `/` is a subtree pattern; `{$}` expresses the exact trailing slash.
5. Route precedence is specificity-based, not “last registered wins.”
6. `ReadHeaderTimeout` protects a different phase from `ReadTimeout`.
7. Do not call `log.Fatal` from reusable startup code because it skips defers via `os.Exit`.

## Exercises

- [ ] Add exact, wildcard, subtree, and method-specific routes.
- [ ] Write a startup test that registers all routes and catches conflicts.
- [ ] Bind one server to localhost and explain the security difference.

## Interview checks

- Why construct `http.Server` instead of only calling `http.ListenAndServe`?
- How does `ServeMux` choose between overlapping routes?
- What is wrong with relying on `DefaultServeMux`?

