# Lesson 02 — Requests, Responses, and JSON

## Goal

Decode untrusted requests and produce stable, safe responses.

## English explanation

The HTTP handler is an adapter. It parses transport data, performs transport-level validation, calls an application service, maps known outcomes, and serializes a response. Domain rules should not depend on HTTP types.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Handler ជា adapter រវាង HTTP និង application។ វា parse request, validate format, call service, map error និង encode response។ Domain rule មិនគួរដឹង `ResponseWriter` ឬ `Request` ទេ។

## Boundary flow

```mermaid
flowchart LR
    RB["Bounded request body"] --> D["Decode DTO"]
    D --> V["Validate transport fields"]
    V --> C["Map command"]
    C --> S["Service/domain"]
    S --> E["Map result/error"]
    E --> JSON["Encode response DTO"]
```

```go
type createAppointmentRequest struct {
	DoctorID string    `json:"doctorId"`
	StartsAt time.Time `json:"startsAt"`
}

func decodeJSON(w http.ResponseWriter, r *http.Request, dst any) error {
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()
	if err := dec.Decode(dst); err != nil { return err }
	if err := dec.Decode(&struct{}{}); !errors.Is(err, io.EOF) {
		return errors.New("body must contain one JSON value")
	}
	return nil
}

func writeJSON(w http.ResponseWriter, status int, value any) error {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	return json.NewEncoder(w).Encode(value)
}
```

## Response commit rule

```mermaid
stateDiagram-v2
    [*] --> Mutable
    Mutable --> Committed: WriteHeader or first Write
    Committed --> Committed: More body bytes
    Committed --> [*]
```

The first `WriteHeader` wins. Calling `Write` first implicitly sends status 200. Therefore validate and perform fallible work before committing the response when possible.

## Error contract

Use a stable structure such as:

```json
{
  "code": "APPOINTMENT_CONFLICT",
  "message": "The selected time is no longer available",
  "requestId": "req-123",
  "fields": {}
}
```

Log internal causes separately. Clients should depend on a stable code, not database messages.

## What developers often miss

1. Decode success is not validation success.
2. Without a size limit, an attacker can force large memory/disk work.
3. A decoder accepts a second JSON value unless you explicitly reject trailing content.
4. `omitempty` can erase the distinction between missing and zero.
5. `time.Time` JSON expects a precise timestamp contract; date-only values need a different type/policy.
6. Once a response is committed, late encoding errors cannot change it to 500 cleanly.
7. Do not serialize domain structs accidentally; DTOs protect wire compatibility and sensitive fields.
8. Set headers before `WriteHeader`.

## Exercises

- [ ] Reject unknown fields, extra JSON values, and bodies over 1 MiB.
- [ ] Model PATCH where missing, null, and empty string differ.
- [ ] Map validation, not-found, conflict, unauthorized, and unexpected errors.

## Interview checks

- Binding versus validation?
- What commits an HTTP response?
- Why use transport DTOs instead of domain structs?

