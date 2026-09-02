# Lesson 04 — Input, Validation, Errors, and Responses

## Goal

Build a consistent contract layer because Chi intentionally does not impose one.

## English explanation

Chi routes requests; your application defines decoding, validation, response, and error conventions. This is useful control, but inconsistency appears quickly if every handler invents its own behavior. Create small shared transport helpers and keep domain validation in the domain/application layer.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Chi route request ប៉ុណ្ណោះ។ Project ត្រូវកំណត់ JSON decode, validation, response និង error contract។ បង្កើត helper តូចៗសម្រាប់ HTTP ប៉ុន្តែ domain validation នៅ service/domain។

## Validation layers

```mermaid
flowchart LR
    JSON["Decode/shape"] --> F["Field syntax"]
    F --> D["Domain invariant"]
    D --> A["Authorization"]
    A --> DB["Database constraint"]
```

Examples:

- decode: body contains one valid JSON object;
- syntax: ID parses, timestamp has required format;
- domain: end is after start and booking is allowed;
- authorization: this doctor may act on this appointment;
- persistence: unique/exclusion constraint prevents races.

```go
func (h *Handler) Create(w http.ResponseWriter, r *http.Request) {
	var in createRequest
	if err := httpx.DecodeJSON(w, r, &in); err != nil {
		httpx.WriteProblem(w, 400, "INVALID_REQUEST")
		return
	}

	booking, err := h.service.Create(r.Context(), in.Command())
	if err != nil {
		httpx.WriteServiceError(w, r, err)
		return
	}
	httpx.WriteJSON(w, http.StatusCreated, bookingResponseFrom(booking))
}
```

Use `errors.Is/As` or a deliberate error-category API. Do not create HTTP errors in the domain. The HTTP adapter decides whether a domain outcome maps to 400, 404, 409, 422, or another status according to the public contract.

## What developers often miss

1. Validator struct tags are transport syntax, not the whole domain model.
2. Database constraints are still required for concurrent invariants.
3. Generic response envelopes often add noise; standardize only what clients need.
4. Do not reveal internal error strings or distinguish resources in ways that leak existence.
5. Encode failures after headers are committed cannot become a clean error response.
6. Error mapping should be tested as a public compatibility contract.
7. Localization belongs in user-facing clients or a clear server policy; stable codes matter more than unstable English text.
8. Keep problem details free of sensitive patient data.

## Exercises

- [ ] Implement strict JSON helpers and consistent problem responses.
- [ ] Map sentinel and typed errors without string comparison.
- [ ] Prove a database constraint handles two concurrent bookings.

## Interview checks

- What validation belongs at each layer?
- Why does Chi not automatically bind JSON?
- How do domain errors become HTTP responses?

