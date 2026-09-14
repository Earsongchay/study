# Stage 08 — HTTP, API Contracts, Authentication, and Errors

## Goal

Integrate APIs through explicit contracts, model every meaningful outcome, and keep browser authentication secure.

## English explanation

`HttpClient` returns cold observables: subscribing initiates the request, and multiple subscriptions may create multiple requests. Keep transport DTOs at the system boundary and map them into domain/view models when naming, type, or meaning differs.

Interceptors handle truly cross-cutting transport behavior such as credentials, correlation IDs, and normalized protocol errors. They should not secretly implement feature business rules.

Authentication proves identity. Authorization decides whether the identity may perform an operation. UI role checks improve experience, but only the server can enforce authorization.

For browser applications, an OAuth/OIDC authorization-code flow with PKCE is safer than inventing login. A Backend-for-Frontend can keep tokens server-side and expose an HttpOnly session cookie. Cookies require a CSRF strategy; browser-readable tokens increase XSS impact. Security is a threat-model decision, not a copied snippet.

The error-outcome table above is organized along one axis: who or what can recover from the failure, and how. A 401 is recoverable by the app itself, refreshing the session invisibly to the user. A 409/412 needs the user to reload and reconcile conflicting state, because the app cannot safely guess which version should win. A 429 needs the app to slow down and retry later. A 403 is not recoverable from the client at all — repeating the request only wastes a round trip. Centralizing this mapping in one interceptor, instead of scattering `if (error.status === ...)` checks across components, keeps every screen's error handling consistent and makes the recovery policy easy to audit in one place.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

`HttpClient` ផ្តល់ cold Observable។ Subscription អាចបង្កើត request ដូច្នេះ subscribe ពីរដងអាច call API ពីរដង។ DTO ពី API គួរនៅ boundary ហើយ map ទៅ model របស់ app ពេលឈ្មោះ/type/meaning ខុសគ្នា។

Interceptor សម្រាប់ transport concern រួមដូចជា credentials, correlation ID និង error normalization មិនគួរលាក់ business rule របស់ feature។ Authentication បញ្ជាក់ថា user ជានរណា; authorization បញ្ជាក់ថាអាចធ្វើអ្វី។ Backend ត្រូវ enforce authorization ជានិច្ច។

តារាង error-outcome ខាងលើរៀបចំតាមអ័ក្សមួយ៖ អ្នកណា ឬអ្វីអាចដោះស្រាយបញ្ហានេះវិញ ហើយដោះស្រាយយ៉ាងដូចម្តេច។ 401 អាចដោះស្រាយដោយ app ខ្លួនឯង ដោយ refresh session ដោយស្ងាត់ៗ។ 409/412 ត្រូវការឲ្យ user reload និងផ្សះផ្សាស្ថានភាពដែលប៉ះទង្គិចគ្នា ព្រោះ app មិនអាចទាយថា version មួយណាត្រូវឈ្នះដោយសុវត្ថិភាព។ 429 ត្រូវការឲ្យ app យឺត ហើយ retry ក្រោយ។ ចំណែក 403 មិនអាចដោះស្រាយបានពី client ទេ—ការស្នើសុំម្តងទៀតគ្រាន់តែខាតបង់ round trip។ ការដាក់ mapping នេះកណ្តាលនៅ interceptor តែមួយ ជំនួសឲ្យការត្រួតពិនិត្យ `if (error.status === ...)` នៅគ្រប់ component រក្សាឲ្យការដោះស្រាយកំហុសនៅគ្រប់ screen ស្របគ្នា ហើយងាយស្រួល audit policy នៃការស្តារឡើងវិញនៅកន្លែងតែមួយ។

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
- When the API returns a 401 mid-session, `catchError` intercepts it before the caller ever sees an error: `auth.refresh()` runs first, and only if that succeeds does `next(request.clone())` reissue the original call with fresh credentials.
- Rethrowing every error status as a generic `Error` instead of a typed `AppError` per case would force every component to duplicate this same switch statement in its own error handling; centralizing it here means UI components only ever branch on `error.kind`.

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

## Example: error-mapping interceptor

```ts
export const errorMappingInterceptor: HttpInterceptorFn = (request, next) => {
  const auth = inject(AuthSession);

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 401:
          return auth.refresh().pipe(
            switchMap(() => next(request.clone())),
          );
        case 403:
          return throwError(() => new AppError('forbidden', 'You do not have access to this resource.'));
        case 404:
          return throwError(() => new AppError('not-found', 'This item no longer exists.'));
        case 409:
          return throwError(() => new AppError('conflict', 'Someone else changed this first. Reload and retry.'));
        case 412:
          return throwError(() => new AppError('stale-version', 'Your copy is out of date. Reload and retry.'));
        case 429:
          return throwError(() => new AppError('rate-limited', 'Too many requests. Please wait and try again.'));
        default:
          return error.status >= 500
            ? throwError(() => new AppError('server-error', 'Something went wrong. Please try again.'))
            : throwError(() => error);
      }
    }),
  );
};
```

This interceptor turns the outcome table above into behavior: a 401 triggers a session refresh and a single retry of the same request; 403/404/409/412/429 become typed `AppError`s carrying a message that is safe to show the user; and any 5xx is normalized into one generic "try again" error so raw server exceptions never reach the UI.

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

## Check yourself

<details>
<summary>Q1: Why does subscribing twice to the same `HttpClient` call risk sending two separate HTTP requests?</summary>

`HttpClient` observables are cold, meaning the request is only initiated when something subscribes; each new subscription re-runs the whole request from scratch rather than sharing an in-flight or completed one. Avoiding duplicate requests requires a single owner subscribing (or a deliberate sharing operator), not multiple independent subscribers.

</details>

<details>
<summary>Q2: Why doesn't a type parameter like `http.get<User>()` protect against a malformed API response at runtime?</summary>

The generic type only tells the TypeScript compiler what shape to assume; it performs no runtime check on the actual JSON returned. If the server sends a differently shaped payload, the code compiles fine but can fail or misbehave at runtime — runtime validation is needed when the response isn't fully trusted.

</details>

<details>
<summary>Q3: Why is an HttpOnly session cookie from a BFF safer against XSS than a token stored in localStorage, and what protection does it require in exchange?</summary>

JavaScript cannot read an HttpOnly cookie, so a cross-site-scripting exploit can't exfiltrate it the way it could steal a token sitting in localStorage. In exchange, cookies are sent automatically by the browser, so the app needs a CSRF strategy to stop other origins from triggering unwanted authenticated requests.

</details>

<details>
<summary>Q4: Why must a retry interceptor coordinate with authentication/refresh logic rather than operate independently?</summary>

If many requests fail with 401 at once and each independently triggers its own token refresh and retry, you get a "refresh storm" of redundant refresh calls and possible race conditions over which token is current. Interceptors need defined ordering and shared coordination (e.g. one in-flight refresh reused by all waiting requests) to behave correctly together.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Build an API-backed feature with DTO mapping, structured error states, correlated requests, tested authorization UX, and a documented server security contract.

