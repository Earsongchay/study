# Stage 08 — HTTP, API Contracts, Authentication, and Errors

## Goal

Integrate APIs through explicit contracts, model every meaningful outcome, and keep browser authentication secure.

## English explanation

`HttpClient` returns cold observables: subscribing initiates the request, and multiple subscriptions may create multiple requests. Keep transport DTOs at the system boundary and map them into domain/view models when naming, type, or meaning differs.

Interceptors handle truly cross-cutting transport behavior such as credentials, correlation IDs, and normalized protocol errors. They should not secretly implement feature business rules.

Authentication proves identity. Authorization decides whether the identity may perform an operation. UI role checks improve experience, but only the server can enforce authorization.

For browser applications, an OAuth/OIDC authorization-code flow with PKCE is safer than inventing login. A Backend-for-Frontend can keep tokens server-side and expose an HttpOnly session cookie. Cookies require a CSRF strategy; browser-readable tokens increase XSS impact. Security is a threat-model decision, not a copied snippet.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

`HttpClient` ផ្តល់ cold Observable។ Subscription អាចបង្កើត request ដូច្នេះ subscribe ពីរដងអាច call API ពីរដង។ DTO ពី API គួរនៅ boundary ហើយ map ទៅ model របស់ app ពេលឈ្មោះ/type/meaning ខុសគ្នា។

Interceptor សម្រាប់ transport concern រួមដូចជា credentials, correlation ID និង error normalization មិនគួរលាក់ business rule របស់ feature។ Authentication បញ្ជាក់ថា user ជានរណា; authorization បញ្ជាក់ថាអាចធ្វើអ្វី។ Backend ត្រូវ enforce authorization ជានិច្ច។

## Request flow

```mermaid
sequenceDiagram
    participant C as Component
    participant R as Repository
    participant I as Interceptors
    participant B as BFF/API
    C->>R: load tasks
    R->>I: GET /api/v1/tasks
    I->>B: credentials + correlation ID
    B-->>I: DTO response or problem
    I-->>R: normalized transport result
    R-->>C: mapped model/state
```

## Example: DTO mapping

```ts
export type TaskDto = Readonly<{
  id: string;
  title: string;
  completed_at: string | null;
  version: number;
}>;

export type Task = Readonly<{
  id: string;
  title: string;
  completed: boolean;
  version: number;
}>;

function toTask(dto: TaskDto): Task {
  return {
    id: dto.id,
    title: dto.title,
    completed: dto.completed_at !== null,
    version: dto.version,
  };
}

@Injectable()
export class HttpTaskRepository {
  private readonly http = inject(HttpClient);

  list(): Observable<readonly Task[]> {
    return this.http.get<readonly TaskDto[]>('/api/v1/tasks').pipe(
      map(dtos => dtos.map(toTask)),
    );
  }
}
```

## Example: correlation interceptor

```ts
export const correlationInterceptor: HttpInterceptorFn = (request, next) => {
  const correlationId = crypto.randomUUID();
  const traced = request.clone({
    setHeaders: { 'X-Correlation-ID': correlationId },
  });
  return next(traced);
};
```

## Code explanation

- DTOs preserve the API contract; app models preserve application meaning.
- Mapping prevents snake_case and nullable transport details from spreading into the UI.
- HTTP requests are immutable, so the interceptor clones the request.
- A correlation ID connects browser, gateway, service, and log events without logging sensitive payloads.
- Runtime validation is still required when the server response is not fully trusted or contract drift is costly.

## Model errors by meaning

| Outcome | UI behavior |
|---|---|
| 400 validation | map structured field/form errors |
| 401 unauthenticated | refresh session or begin sign-in |
| 403 unauthorized | explain access denial; do not repeatedly retry |
| 404 not found | resource-specific not-found state |
| 409 conflict | reload/merge/reconfirm based on workflow |
| 412 precondition | optimistic concurrency recovery |
| 429 rate limit | respect retry guidance and slow requests |
| 5xx/transient network | controlled retry for safe operations |

Do not display raw server exceptions. Normalize them into user-safe messages while preserving diagnostic metadata in secure telemetry.

## Authentication diagram

```mermaid
sequenceDiagram
    participant U as Browser
    participant F as Angular app
    participant B as BFF
    participant IdP as Identity provider
    U->>F: open protected route
    F->>B: GET session
    B-->>F: unauthenticated
    U->>B: start login
    B->>IdP: authorization code + PKCE
    IdP-->>B: authorization code
    B->>IdP: exchange code for tokens
    B-->>U: HttpOnly session cookie
    F->>B: API request with session cookie
```

## What developers often miss

1. **Multiple subscriptions can duplicate HTTP requests.** Share deliberately or let one owner subscribe.
2. **Type parameters do not validate JSON.** `get<User>()` is a compiler promise.
3. **Interceptors can run in unexpected order.** Test authentication, retry, and error interactions.
4. **Retry can duplicate writes.** Use idempotency keys and server guarantees for critical commands.
5. **Refreshing tokens concurrently needs coordination.** Avoid a refresh storm from many 401 responses.
6. **Local storage tokens amplify XSS.** A BFF/HttpOnly cookie changes the threat profile, but requires CSRF protection.
7. **CORS is not authorization.** Non-browser clients ignore browser CORS enforcement.
8. **Never log tokens, medical data, passwords, or full sensitive payloads.** Correlation metadata is safer.
9. **Optimistic UI needs rollback/conflict behavior.** A fast UI that silently lies is worse than a measured wait.
10. **Client clocks are not authoritative.** Server expiry and version rules must tolerate skew.

## Exercises

- [ ] Map DTOs and validate an unknown response.
- [ ] Implement loading, empty, forbidden, conflict, and retryable-error UI.
- [ ] Test an interceptor chain and request headers.
- [ ] Design a duplicate-safe create command with an idempotency key.
- [ ] Draw a threat model for local-storage tokens versus BFF cookies.

## Interview checks

- Why is an `HttpClient` generic not runtime validation?
- Why can two subscriptions issue two requests?
- Compare authentication and authorization.
- Compare local-storage tokens and HttpOnly session cookies.
- How should a UI recover from optimistic concurrency conflict?

## Completion evidence

Build an API-backed feature with DTO mapping, structured error states, correlated requests, tested authorization UX, and a documented server security contract.

