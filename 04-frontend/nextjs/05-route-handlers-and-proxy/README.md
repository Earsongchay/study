# Stage 05 — Route Handlers & Proxy

## Goal

Add a JSON API endpoint to TaskFlow, and understand `proxy.ts` — a file
this course almost taught under its old, more familiar name.

## Route Handlers: APIs inside `app/`

A **Route Handler** is a `route.ts` file that exports functions named
after HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`,
`OPTIONS`), using the standard Web `Request`/`Response` APIs. It's the
App Router's equivalent of an API route — and it cannot live at the same
segment as a `page.tsx` (Stage 01 already mentioned why).

```ts
// app/api/tasks/route.ts
import { NextResponse } from "next/server";
import { getTasks } from "@/lib/data";

export async function GET() {
  const tasks = await getTasks();
  return NextResponse.json(tasks);
}
```

This calls the exact same cached `getTasks()` from Stage 03. That matters:
with Cache Components enabled, **`GET` Route Handlers follow the same
prerendering model as pages** — they run at request time by default, can
be fully prerendered when they touch no uncached or runtime data, and
`"use cache"` inside a helper function (as `getTasks` already has) lets
them serve cached data too. That's exactly what TaskFlow's build output
already showed you in Stage 03: `/api/tasks` was marked `○` (static),
`Revalidate 1m / Expire 1h` — identical to `/tasks`, because both read
from the same cached function.

```bash
curl http://localhost:3000/api/tasks
# [{"id":"1","title":"Learn the App Router","completed":true,...}, ...]
```

A Route Handler is the right tool when something *outside* your own
Next.js frontend needs to talk to your data — a mobile app, a webhook, a
third-party integration — not for data your own Server Components can
just fetch directly (they don't need to round-trip through your own API).

## Proxy: the file that used to be called Middleware

> **Good to know**, straight from the framework itself: "Starting with
> Next.js 16, Middleware is now called Proxy to better reflect its
> purpose. The functionality remains the same."

This is not a rumor picked up secondhand — building TaskFlow with a file
literally named `middleware.ts` and running `next build` printed this
warning directly:

```text
⚠ The "middleware" file convention is deprecated. Please use "proxy" instead.

  To migrate automatically, run:
  npx @next/codemod@canary middleware-to-proxy .
```

Running that exact codemod renamed the file to `proxy.ts` and renamed the
exported function from `middleware` to `proxy` — nothing else changed. If
you've learned "Middleware" from any pre-16 material, this is the same
concept under its current name.

```ts
// proxy.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/todos") {
    const url = request.nextUrl.clone();
    url.pathname = "/tasks";
    return NextResponse.redirect(url);
  }

  const response = NextResponse.next();
  response.headers.set("x-taskflow-visited", "true");
  return response;
}

export const config = {
  matcher: ["/todos", "/tasks/:path*"],
};
```

Proxy runs **before** a request reaches routing — before any `page.tsx`
or `route.ts` — so it can redirect, rewrite, or modify headers based on
the incoming request. TaskFlow's proxy does two small things: it
permanently redirects a legacy `/todos` URL to `/tasks`, and it stamps
every matched response with a custom header (a stand-in for something
like a request-tracing ID in a real app).

`matcher` limits which paths run through the proxy at all — TaskFlow only
needs it for `/todos` (to redirect) and everything under `/tasks` (for the
header). Without a matcher, proxy runs on every request, including static
assets, which is wasteful.

### What Proxy is not for

The docs are direct about this, and it's easy to reach for Proxy when you
shouldn't:

- **Not for slow data fetching.** Proxy is meant for fast checks, not a
  place to make a database call before every request.
- **`fetch`'s caching options do nothing here.** `cache`, `next.revalidate`,
  and `next.tags` on a `fetch` call have no effect inside Proxy — the
  caching model from Stage 03 doesn't apply to this file.
- **Not a full auth solution.** Proxy can do *optimistic* checks (redirect
  an obviously-logged-out user before they see a protected page), but real
  authorization still has to happen server-side, in the page or action
  that actually reads or mutates data.

## Check yourself

<details>
<summary>1. Why can't <code>app/api/tasks/route.ts</code> coexist with a <code>app/api/tasks/page.tsx</code>?</summary>

Each <code>route.ts</code> or <code>page.tsx</code> takes over all HTTP verbs for its segment — Next.js doesn't allow both at the same route, since it wouldn't know whether a request should render a page or hit the handler.
</details>

<details>
<summary>2. TaskFlow's build output marks <code>/api/tasks</code> as static (○) with the same revalidate/expire window as <code>/tasks</code>. Why?</summary>

Both read through the same cached <code>getTasks()</code> function from <code>lib/data.ts</code>. With Cache Components enabled, a <code>GET</code> Route Handler follows the same prerendering rules as a page, so calling the same cached function produces the same static, time-bound result.
</details>

<details>
<summary>3. What is the actual functional difference between the old "Middleware" and the current "Proxy" in Next.js 16?</summary>

None — the framework's own documentation states the functionality is unchanged; only the file name (<code>middleware.ts</code> → <code>proxy.ts</code>) and exported function name (<code>middleware</code> → <code>proxy</code>) changed, to better describe what it does.
</details>

<details>
<summary>4. Why shouldn't TaskFlow's <code>proxy.ts</code> make a database call to decide whether to redirect a request?</summary>

Proxy is explicitly not intended for slow data fetching — it runs in front of every matched request, so slow work there adds latency to every one of them. It's meant for fast, request-shape-based checks, not data access.
</details>

## Feynman prompt

Explain, without looking, why a teammate who learned "Middleware" from an
older course isn't wrong, just out of date — and what specifically changed
versus what didn't.

## Exercises

- [ ] Add a `POST` handler to `app/api/tasks/route.ts` that calls
      `createTask` directly, and decide: should this exist, given that
      `createTaskAction` (Stage 04) already does the same thing for the UI?
      What's actually different about who would call this one?
- [ ] Remove `/tasks/:path*` from `proxy.ts`'s `matcher` and confirm (via
      the response headers) that the custom header stops appearing on
      `/tasks`.
- [ ] Intentionally rename `proxy.ts` back to `middleware.ts` (keep the
      `proxy` export name), run `next build`, and read the exact
      deprecation warning yourself.
- [ ] Read `node_modules/next/dist/docs/01-app/01-getting-started/16-proxy.md` in full — it's short.

## Review again

Explain what Proxy runs before, and list the two things TaskFlow's
`proxy.ts` actually does, from memory. Revisit this stage again in 1 day,
in 1 week, and in 1 month.
