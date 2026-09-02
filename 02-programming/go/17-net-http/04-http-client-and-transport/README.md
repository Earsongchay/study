# Lesson 04 — HTTP Client and Transport

## Goal

Make outbound HTTP calls with reuse, deadlines, safe retries, body cleanup, and observable failures.

## English explanation

`http.Client` is safe for concurrent use and should usually be reused. Its `Transport` manages connection pooling, TLS, proxies, and protocol details. Creating a client per request wastes connections; using the zero-value client without any surrounding deadline can wait too long.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

`http.Client` អាច share រវាង goroutine ហើយគួរ reuse។ `Transport` គ្រប់គ្រង connection pool, TLS និង proxy។ កុំបង្កើត client ថ្មីសម្រាប់គ្រប់ request ហើយត្រូវមាន timeout/deadline។

## Outbound call

```mermaid
flowchart LR
    S["Service"] --> C["Shared http.Client"]
    C --> T["Transport connection pool"]
    T --> D["Downstream"]
    D --> T
    T --> C
```

```go
type PatientClient struct {
	baseURL string
	client  *http.Client
}

func (c *PatientClient) Get(ctx context.Context, id string) (Patient, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet,
		c.baseURL+"/patients/"+url.PathEscape(id), nil)
	if err != nil { return Patient{}, fmt.Errorf("build request: %w", err) }

	resp, err := c.client.Do(req)
	if err != nil { return Patient{}, fmt.Errorf("get patient: %w", err) }
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		_, _ = io.Copy(io.Discard, io.LimitReader(resp.Body, 64<<10))
		return Patient{}, fmt.Errorf("get patient: status %d", resp.StatusCode)
	}
	var out Patient
	if err := json.NewDecoder(io.LimitReader(resp.Body, 1<<20)).Decode(&out); err != nil {
		return Patient{}, fmt.Errorf("decode patient: %w", err)
	}
	return out, nil
}
```

## Timeout budget

Use the incoming context deadline as the total request budget, then configure transport phase limits such as dial and response-header timeouts. Avoid stacking arbitrary timeouts that contradict the caller's budget.

## Retry policy

Retry only when all are true:

- the failure is plausibly transient;
- the operation is idempotent or protected by an idempotency key;
- the remaining deadline permits it;
- attempts are bounded with jittered backoff;
- the retry does not multiply overload.

## What developers often miss

1. Reuse clients and transports; do not create one per request.
2. Always close response bodies, including non-2xx responses.
3. A response can exist with an error in special redirect cases; follow the API contract.
4. `Client.Timeout` includes connection, redirects, and reading the body; request context may provide the better per-call budget.
5. Retrying POST can duplicate effects.
6. Unlimited `io.ReadAll` trusts the downstream response size.
7. Never put secrets in URLs because logs and intermediaries may record them.
8. Status codes such as 404/409 are application outcomes, not `client.Do` transport errors.
9. Connection-pool limits must align with downstream capacity.

## Exercises

- [ ] Build a fake downstream with `httptest.Server`.
- [ ] Test timeout, malformed JSON, oversized body, 404, 500, and disconnect.
- [ ] Add a bounded retry only for a safe idempotent request.

## Interview checks

- Why reuse `http.Client`?
- Transport error versus HTTP error response?
- When is a retry safe?

