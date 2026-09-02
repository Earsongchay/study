# Lesson 00 — HTTP and `net/http` Mental Model

## Goal

Understand HTTP messages and follow a request through Go's server types.

## English explanation

HTTP is a request-response protocol. A client sends a method, target, headers, and optional body. A server selects a handler, and the handler writes a status, headers, and optional body. `net/http` models this with `*http.Request`, `http.ResponseWriter`, and `http.Handler`.

```go
type Handler interface {
	ServeHTTP(ResponseWriter, *Request)
}
```

`http.HandlerFunc` adapts an ordinary function with the correct signature into a handler. This tiny interface is why routers, middleware, static file servers, reverse proxies, and application handlers compose.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

HTTP ជា request-response protocol។ Client ផ្ញើ method, URL, header និង body។ Server ជ្រើស handler ហើយ handler សរសេរ status, header និង body។ `net/http` តំណាងវាដោយ `Request`, `ResponseWriter` និង interface `Handler` ដែលមាន method មួយប៉ុណ្ណោះ។

## Request journey

```mermaid
sequenceDiagram
    participant C as Client
    participant S as http.Server
    participant M as ServeMux
    participant H as Handler
    C->>S: HTTP request bytes
    S->>S: Parse request
    S->>M: ServeHTTP(w, r)
    M->>H: Select matching handler
    H-->>S: Write headers/status/body
    S-->>C: HTTP response bytes
```

## Minimal example

```go
func hello(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/plain; charset=utf-8")
	w.WriteHeader(http.StatusOK)
	_, _ = io.WriteString(w, "Hello, Go\n")
}

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /hello", hello)
	log.Fatal(http.ListenAndServe(":8080", mux))
}
```

The server normally handles different connections and requests concurrently. Handler code must therefore avoid unsynchronized shared mutation.

## What developers often miss

1. HTTP is stateless, but your process, cookies, caches, and database introduce state.
2. A handler may be called concurrently; mutable handler fields need safe ownership.
3. `ResponseWriter` is request-scoped; never store it or use it after the handler ends.
4. The request context is cancelled when the client disconnects or the server cancels work, but code must observe it.
5. Headers are metadata, not automatically trusted input.
6. HTTP success means transport success, not necessarily business success.

## Exercises

- [ ] Draw the request path from TCP accept to handler response.
- [ ] Add a second route returning `204 No Content`.
- [ ] Send concurrent requests to a handler with an unsafe counter and run the race detector.

## Interview checks

- What is the purpose of `http.Handler`?
- Why can an HTTP handler have data races?
- What is owned by the request versus the whole process?

