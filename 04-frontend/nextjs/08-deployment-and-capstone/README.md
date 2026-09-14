# Stage 08 — Deployment & Capstone

## Goal

Know how TaskFlow would actually ship, and be able to defend every
architectural decision made across this course out loud, unaided.

## Deployment options

| Option | Feature support | When to reach for it |
|---|---|---|
| Node.js server (`next start`) | All | Your own infrastructure, full control |
| Docker container | All | Kubernetes, any container-based platform |
| Static export (`output: "export"`) | Limited | No server-dependent features at all |
| Platform adapter (Vercel, Bun, others) | Varies | A managed platform builds and deploys for you |

TaskFlow **cannot** use static export as-is: it has Server Actions, a
Route Handler, Proxy, and Cache Components with a Partial Prerender route
— all of which require a server. Static export is the right choice for a
project with no server-dependent features at all, which TaskFlow
deliberately isn't (it's built to teach those features).

### Node.js server

```json
// package.json — already correct in TaskFlow
{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start"
  }
}
```

```bash
npm run build
npm run start
```

This is exactly what this course has been running locally the whole time.
Any host that can run a Node.js process supports every feature TaskFlow
uses.

### Docker

The official guidance points at `output: "standalone"` in
`next.config.ts` specifically for Docker: it produces a minimal
production bundle containing only the files actually needed to run,
instead of the full `node_modules` tree. TaskFlow doesn't set this by
default (Stage 00 kept `next.config.ts` close to defaults on purpose), but
it's a one-line addition before containerizing:

```ts
// next.config.ts, for a Docker deployment specifically
const nextConfig: NextConfig = {
  cacheComponents: true,
  output: "standalone",
};
```

## Production checklist, specific to what this course built

Before shipping anything built the way TaskFlow was:

- [ ] Every `"use cache"` function has a deliberate `cacheLife`, not the implicit default (Stage 03).
- [ ] Every mutation calls `updateTag`/`revalidateTag` for the exact tags it affects — not a broader `revalidatePath` that invalidates more than necessary (Stage 04).
- [ ] Every Server Action checks authorization itself — never relies on a button being hidden in the UI (Stage 04).
- [ ] `proxy.ts`'s `matcher` is scoped to what actually needs it, not every request (Stage 05).
- [ ] Every route that must return a real HTTP 404 (not a "soft" streamed one) has been checked against the streaming behavior from Stage 07.
- [ ] `npm run build` passes with **no** blocking-prerender errors — Cache Components will refuse to build silently-broken caching, which is exactly the point.

## Capstone: defend the architecture

Walk through TaskFlow end to end, out loud, without opening any file:

```mermaid
flowchart TD
    U["User visits /tasks"] --> P["proxy.ts\nadds header, redirects legacy /todos"]
    P --> L["(app)/layout.tsx\nshared nav"]
    L --> PAGE["tasks/page.tsx\nServer Component, awaits cached getTasks()"]
    PAGE --> FORM["AddTaskForm\nClient Component, useActionState"]
    PAGE --> ITEM["TaskItem\nClient Component, useTransition"]
    FORM --> ACT["createTaskAction\n'use server', mutates + updateTag('tasks')"]
    ITEM --> ACT2["toggleTaskAction / deleteTaskAction"]
    ACT --> DATA["lib/data.ts\n'use cache' + cacheTag('tasks')"]
    ACT2 --> DATA
```

Questions you should be able to answer without notes:

1. Why is `tasks/page.tsx` a Server Component, but `TaskItem` and
   `AddTaskForm` aren't?
2. Why does `getTasks()` have `"use cache"` but `getTaskActivity()`
   doesn't — and what would break if you swapped them?
3. Why does every Server Action end with a call to `updateTag`, and why
   that function specifically instead of `revalidatePath`?
4. What's the actual difference between `middleware.ts` and `proxy.ts`,
   and why does that distinction matter less than people initially assume?
5. Why can `/tasks/does-not-exist` correctly show "Task not found" while
   still returning HTTP 200?

If any of those stall, that's not a failure — it's exactly what the
Feynman prompts in each stage were for. Go reread that stage's mental
model paragraph, not the whole stage.

## Interview questions

- "Explain the difference between a Server Component and a Client
  Component, and when you'd choose each."
- "What problem does Cache Components solve that the older fetch-cache
  model didn't?"
- "Walk me through what happens, end to end, when a user submits a form
  wired to a Server Action."
- "Why might a route return a 200 status code while showing a 404 page,
  and is that actually a problem?"
- "How would you decide between `revalidateTag` and `updateTag` after a
  mutation?"

## Check yourself

<details>
<summary>1. Why can't TaskFlow use <code>output: "export"</code> (static export) as it's built?</summary>

Static export supports no server-dependent features at all, and TaskFlow uses several: Server Actions, a Route Handler, Proxy, and Cache Components with a route that streams dynamic content. Any one of these would be unsupported.
</details>

<details>
<summary>2. What does <code>output: "standalone"</code> change, and why is it specifically relevant to a Docker deployment?</summary>

It produces a minimal production build containing only the files actually needed at runtime, instead of the full <code>node_modules</code> tree — which keeps a container image small, where copying the entire dependency tree would otherwise be wasteful.
</details>

<details>
<summary>3. What does a clean <code>npm run build</code> with Cache Components enabled actually prove about TaskFlow, beyond "the code compiles"?</summary>

That every async read in the app is deliberately either cached (<code>"use cache"</code>) or wrapped in <code>&lt;Suspense&gt;</code> — the build would fail with a blocking-prerender error otherwise, so a passing build is a guarantee about caching correctness, not just syntax.
</details>

## Feynman prompt

Pick one interview question from the list above and answer it out loud, in
under 90 seconds, using TaskFlow's real files as your example — not a
generic textbook answer.

## Exercises

- [ ] Add `output: "standalone"` to `next.config.ts`, run `npm run build`, and inspect the `.next/standalone` folder it produces.
- [ ] Write a minimal `Dockerfile` for TaskFlow using the standalone output (the official Next.js Docker example repository, linked from the bundled deploying docs, is a good reference to compare against — don't just copy it uncritically).
- [ ] Without looking at any stage, sketch TaskFlow's full request-to-response flow diagram from memory, then compare it against the one above.
- [ ] Teach this entire course to someone else, using only TaskFlow's code as your slides.

## Review again

This is the last stage — the real spacing schedule starts now. Revisit
the capstone diagram and the five defend-the-architecture questions again
in 1 day, in 1 week, and in 1 month. If a question is still shaky at the
1-month mark, that's the stage to reread, not this one.
