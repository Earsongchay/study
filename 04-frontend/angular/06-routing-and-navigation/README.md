# Stage 06 — Routing and Navigation

## Goal

Make URLs the durable source of navigation state and build lazy, protected, testable route trees.

## English explanation

The Angular Router maps a URL to a component tree. A good URL survives refresh, supports browser history, is bookmarkable, and can reproduce shareable state.

Use path parameters for resource identity, query parameters for optional view state, and fragments for a location within a document. Lazy loading should follow feature boundaries, not arbitrary file size.

Guards decide navigation experience. They are not security boundaries because browser code is controlled by the user. The backend must authorize every protected operation.

Resolvers delay activation until data arrives. This can avoid a temporary empty page, but it also blocks navigation. Prefer component-level loading when the page shell can be useful immediately.

A naive routing approach lets each routed component fetch its own data inside its lifecycle hook: the route activates immediately, the template renders once with an undefined or empty model, and only later does the request resolve into real data. This produces a visible flash between "nothing yet" and "here is the page," and when several components or guards each decide independently what "not loaded" should look like, transient states drift out of sync with each other, sometimes racing a guard's own async decision. Resolving data ahead of activation removes that ambiguity: the router does not hand control to the component tree until the data is already in hand, so the component's first render is also its complete render, at the cost of a navigation that must wait on the network before anything appears.

## សេចក្តីពន្យល់ជាភាសាខ្មែរ

Angular Router ភ្ជាប់ URL ទៅ component tree។ URL ល្អអាច refresh, back/forward, bookmark និង share បាន។ Path parameter សម្រាប់ resource identity, query parameter សម្រាប់ filter/page ហើយ fragment សម្រាប់ទីតាំងក្នុង document។

Guard គ្រប់គ្រង navigation UX ប៉ុណ្ណោះ មិនមែន security ពិតទេ ព្រោះ user អាចកែ browser code/request។ Backend ត្រូវ authorize រាល់ protected operation។ Resolver អាចរង់ចាំ data មុនបើក page ប៉ុន្តែវាធ្វើឱ្យ navigation រង់ចាំដែរ។

វិធីសាស្ត្រ naive គឺ component ខ្លួនឯង load data ក្នុង lifecycle hook របស់វា ដូច្នេះ route ចូល activate ភ្លាមៗ ហើយ template render ជាមុនដោយគ្មាន data (undefined ឬ empty) មុននឹង request ត្រឡប់មកវិញ។ វាបង្កើត flash រវាង state ទទេ និង state ពិត ហើយប្រសិនបើ component ឬ guard ច្រើនកំណត់ដោយឡែកពីគ្នាថា "មិនទាន់ load" មើលទៅដូចម្តេច ពួកវាអាច race គ្នា ធ្វើឱ្យ UI មិនស៊ីគ្នា។ ការប្រើ resolver ដើម្បី resolve data មុន component activate បំបាត់បញ្ហានេះ ព្រោះ router មិនប្រគល់សិទ្ធិទៅ component រហូតដល់ data រួចរាល់ ដូច្នេះ render ដំបូងគឺ render ពេញលេញ ប៉ុន្តែថ្លៃដើមគឺ navigation ត្រូវរង់ចាំ network មុននឹងអ្វីមួយបង្ហាញ។

## Route matching flow

```mermaid
flowchart TD
    URL["/tasks/open?page=2"] --> M["Match route tree"]
    M --> G["Run guards"]
    G -->|"allowed"| L["Load lazy feature"]
    G -->|"redirect"| R["Return UrlTree"]
    L --> A["Activate components"]
    A --> Q["Read status and query state"]
```

## Example

```ts
export const routes: Routes = [
  {
    path: 'tasks',
    canActivate: [authenticatedGuard],
    loadChildren: () =>
      import('./features/tasks/task.routes').then(m => m.taskRoutes),
  },
  { path: '', pathMatch: 'full', redirectTo: 'tasks' },
  {
    path: '**',
    loadComponent: () =>
      import('./shared/not-found').then(m => m.NotFound),
  },
];

export const taskRoutes: Routes = [
  {
    path: '',
    providers: [TaskStore],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'open' },
      { path: ':status', loadComponent: () =>
          import('./pages/task-list').then(m => m.TaskList) },
    ],
  },
];
```

## Functional guard

```ts
export const authenticatedGuard: CanActivateFn = (_, state) => {
  const session = inject(SessionService);
  const router = inject(Router);

  return session.isAuthenticated()
    ? true
    : router.createUrlTree(['/sign-in'], {
        queryParams: { returnUrl: state.url },
      });
};
```

## Code explanation

- The top route lazy-loads the task feature.
- The feature owns its route-scoped store and children.
- Redirects on an empty path use `pathMatch: 'full'` to avoid matching every URL prefix.
- The wildcard comes last because route matching is ordered.
- The guard returns a `UrlTree` rather than imperatively navigating, making the decision easier to test.
- Validate `returnUrl` before using it to prevent open redirect behavior.
- For an unauthenticated visit to `/tasks/open?page=2`, `authenticatedGuard` calls `session.isAuthenticated()` (false), so it returns `router.createUrlTree(['/sign-in'], { queryParams: { returnUrl: state.url } })` with `state.url` equal to `/tasks/open?page=2`; the router treats that returned tree as the resolved navigation target and redirects to `/sign-in?returnUrl=%2Ftasks%2Fopen%3Fpage%3D2` without ever activating the tasks route.
- A newcomer would likely call `router.navigate(['/sign-in'])` inside the guard and then `return false`, which cancels the attempted navigation and separately triggers a second, unrelated one; returning the `UrlTree` itself avoids that because it is the single navigation outcome the router resolves.

## URL state

```text
/tasks/open?owner=me&sort=due-date&page=2
       └─ path ┘ └──────── query state ────────┘
```

The URL should contain stable, non-sensitive state that a user expects to share or restore. Never put tokens, personal secrets, or confidential search values in a URL; URLs appear in history, logs, analytics, and referrers.

## Example: resolver-based load

```ts
export const taskResolver: ResolveFn<Task> = route => {
  const api = inject(TaskApi);
  return api.getById(route.paramMap.get('id')!);
};
```

```ts
{
  path: ':id',
  resolve: { task: taskResolver },
  loadComponent: () => import('./pages/task-detail').then(m => m.TaskDetail),
}
```

- The resolver runs before the route activates, so `TaskDetail` can read `route.snapshot.data['task']` as an already-loaded `Task`, never `undefined`.
- Tradeoff: the resolver approach means no undefined-data flash, but navigation waits on the network; the component-loading approach (Example, above) navigates instantly, but the component must render its own loading state.

A query parameter is always a string, so it must be parsed and defaulted rather than trusted:

```ts
const raw = this.route.snapshot.queryParamMap.get('page');
const parsed = Number(raw);
const page = Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
```

## What developers often miss

1. **Guard success does not authorize API access.** Server authorization is mandatory.
2. **Route order matters.** Specific routes must precede wildcards.
3. **A resolver can make navigation feel frozen.** Use it only when data is required before any useful view.
4. **Query parameters are strings.** Parse and validate page numbers, enums, and booleans.
5. **Subscriptions to route snapshots do not update** when a component is reused with new parameters.
6. **Relative navigation depends on route context.** Tests should cover nesting.
7. **Preloading trades network/data for future speed.** Do not preload everything on slow connections.
8. **Title and focus need management after navigation** for accessibility.
9. **The host must rewrite deep links to the app entry** or refresh returns a server 404.

## Exercises

- [ ] Put filters and pagination in query parameters.
- [ ] Add an authenticated guard and safe return URL.
- [ ] Test direct navigation, refresh, back, and forward.
- [ ] Add route-level title and post-navigation focus.
- [ ] Compare resolver loading with component loading.

## Interview checks

- Why store filters in the URL?
- Why is a route guard not security?
- Compare `loadChildren` and `loadComponent`.
- When is a resolver appropriate?
- Why can route component reuse create stale snapshot data?

## Check yourself

<details>
<summary>Q1: Why must the wildcard route (`path: '**'`) be declared last in the routes array?</summary>

Route matching is ordered, so the router tests routes top to bottom and activates the first match. A wildcard placed earlier would match every URL, including ones meant for more specific routes further down, so those routes would never be reached.

</details>

<details>
<summary>Q2: In the `authenticatedGuard` example, why does the guard return a `UrlTree` instead of calling `router.navigate()` imperatively?</summary>

Returning a `UrlTree` makes the guard a pure function of its inputs, so a test can call it directly and assert on the returned value without needing a real `Router` to observe a navigation side effect. It also lets the router treat the redirect as part of the same navigation resolution instead of a separate imperative step.

</details>

<details>
<summary>Q3: Why does the guard validate `returnUrl` before using it in a redirect?</summary>

An unvalidated `returnUrl` taken from query parameters could point to an external or attacker-controlled address, letting a crafted link redirect an authenticated user off the site after login (an open redirect). Validating it (e.g. requiring a same-origin relative path) prevents that.

</details>

<details>
<summary>Q4: Why can a component that subscribes to route snapshot values show stale data when the component is reused across parameter changes?</summary>

Angular reuses a component instance for child routes that only differ by parameters rather than destroying and recreating it, so a one-time read of a route snapshot at construction time never sees the new parameter values. The fix is to observe the route's parameter stream (or reactive params) rather than reading a snapshot once.

</details>

## Review again

Before rereading this stage, explain its core idea out loud in your own words and note exactly where you stall — that gap is what to restudy. Then answer the Check Yourself questions from memory. Revisit this stage again in 1 day, 1 week, and 1 month.

## Completion evidence

Build a lazy task feature whose filters survive refresh and history navigation, with tested guards and server deep-link fallback.

