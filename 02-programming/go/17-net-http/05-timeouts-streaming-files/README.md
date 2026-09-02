# Lesson 05 — Timeouts, Streaming, and Files

## Goal

Handle slow clients, large payloads, streaming responses, uploads, and downloads without unbounded resources.

## English explanation

HTTP work has phases: accept, TLS handshake, read headers, read body, run handler/downstream work, write response, and keep-alive idle. One timeout does not protect every phase correctly. Streaming intentionally keeps a response open, so ordinary write deadlines may need a different policy.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

HTTP មាន phase ច្រើន៖ accept, TLS, read header/body, handler, write response និង idle connection។ Timeout មួយមិនអាចការពារគ្រប់ phase បានត្រឹមត្រូវទេ។ Streaming បើក response យូរ ដូច្នេះត្រូវមាន policy ផ្សេង។

## Resource flow

```mermaid
flowchart TD
    I["Incoming bytes"] --> L["Size/rate/time limit"]
    L --> ST["Stream through io.Reader"]
    ST --> P["Process or store"]
    P --> O["Bounded/streamed output"]
```

Use streaming composition:

```go
limited := http.MaxBytesReader(w, r.Body, 10<<20)
defer limited.Close()

hasher := sha256.New()
written, err := io.Copy(io.MultiWriter(destination, hasher), limited)
```

For server-sent streaming, assert flushing capability and watch context:

```go
flusher, ok := w.(http.Flusher)
if !ok { http.Error(w, "streaming unsupported", 500); return }

for event := range events {
	select {
	case <-r.Context().Done(): return
	default:
	}
	fmt.Fprintf(w, "data: %s\n\n", event)
	flusher.Flush()
}
```

## What developers often miss

1. Multipart parsing can use memory and temporary disk; enforce total and per-file limits and cleanup.
2. Never trust uploaded filenames as filesystem paths.
3. `io.Copy` is bounded only by its reader, deadline, storage, or explicit limit.
4. Buffering middleware/proxies can defeat streaming.
5. A disconnected client cancels the request context, but producers must stop too.
6. Slow consumers need backpressure or disconnection policy.
7. Range requests and conditional caching matter for efficient downloads.
8. Do not keep response buffers after the handler; pools need clear ownership.
9. WebSockets and hijacked connections require separate shutdown tracking.

## Exercises

- [ ] Upload a file while hashing without reading it all into memory.
- [ ] Reject a path-traversal filename.
- [ ] Implement SSE that stops when the client disconnects.
- [ ] Test through the same reverse proxy used in production.

## Interview checks

- Why is one timeout insufficient?
- How do you bound file upload resources?
- What can break HTTP streaming?

