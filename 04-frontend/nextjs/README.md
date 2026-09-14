# Next.js 16.3 — From Scratch, Project-First

This course teaches the Next.js **App Router** (Next.js 16.3, React 19) the way
a good Udemy course would: one small real project, built incrementally,
stage by stage, with the actual code in front of you at every step — not
isolated snippets you have to imagine wired together.

Every stage links to real, runnable code in
[`examples/taskflow-app`](./examples/taskflow-app/README.md), a tiny task
manager. You will read its source, run it, and extend it yourself in each
stage's exercises.

## Why this course exists, and a warning about AI training data

Next.js ships fast, and whole conventions get renamed between versions —
this course was written by verifying every claim against `next@16.3.0`
itself (not memory): building the example project, reading its build/dev
output, and cross-checking against the exact documentation bundled inside
`node_modules/next/dist/docs/` for that version. Two concrete examples you
will hit in this course:

- **Middleware is now called Proxy.** `middleware.ts` still works in 16.3,
  but it's deprecated (and Next.js's own build output tells you so) in
  favor of `proxy.ts` with an exported `proxy()` function. Same behavior,
  new name.
- **Cache Components is the current caching model**, not the classic
  `fetch` + `revalidate` pattern most existing tutorials still teach. It's
  opt-in (`cacheComponents: true`), and it changes how you think about
  caching entirely — see Stage 03.

If you ever get stuck on something that behaves differently than a
tutorial (or an AI assistant) told you, remember: `node_modules/next/dist/docs/`
inside any Next.js 16.3+ project holds the exact documentation for the
version you actually have installed. That is the single most useful trick
this course can teach you, independent of any specific stage.

## What you will learn

- the App Router's file-system routing, layouts, and route groups;
- when a component runs on the server vs. the client, and why that matters;
- **Cache Components**: `"use cache"`, `cacheLife`, `cacheTag`, and
  `<Suspense>` as the mechanism for streaming uncached data;
- mutating data with Server Actions (`"use server"`), and invalidating the
  right cache entries afterward with `updateTag`/`revalidateTag`;
- Route Handlers and Proxy (the file that used to be called Middleware);
- styling with Tailwind CSS v4, `next/font`, `next/image`, and the Metadata API;
- `loading.tsx`, `error.tsx`, `not-found.tsx`, and streaming with `<Suspense>`;
- deploying to a Node server, Docker, or a managed platform;
- connecting a real, persistent database behind that same data layer.

## Mental model

```mermaid
flowchart TD
    R["Request or navigation"] --> P["proxy.ts (optional)"]
    P --> RT["File-system routing\napp/**/page.tsx"]
    RT --> SC["Server Components\n(default, run on the server)"]
    SC --> CC["Client Components\n('use client', run in the browser too)"]
    SC --> DATA["Data layer\n'use cache' or <Suspense> for uncached reads"]
    CC --> SA["Server Actions\n('use server', mutate + updateTag/revalidateTag)"]
    SA --> DATA
```

| Question | Server Component | Client Component |
|---|---|---|
| Where does it run? | Only on the server | Server (first render) + browser |
| Can it use `useState`/`useEffect`? | No | Yes |
| Can it read a database/secret directly? | Yes | No |
| Ships JavaScript to the browser? | No | Yes |
| Default in the App Router? | Yes | No — opt in with `"use client"` |

## Curriculum

| Stage | Lesson | Outcome |
|---|---|---|
| 00 | [Mental model & project setup](./00-mental-model-and-setup/README.md) | Create the app, read every generated file, understand the App Router |
| 01 | [Routing, layouts & navigation](./01-routing-layouts-and-navigation/README.md) | Build nested routes, route groups, and dynamic segments |
| 02 | [Server & Client Components](./02-server-and-client-components/README.md) | Choose the right component type and compose them correctly |
| 03 | [Data fetching & caching (Cache Components)](./03-data-fetching-and-caching/README.md) | Cache reads with `"use cache"`, stream the rest with `<Suspense>` |
| 04 | [Mutating data with Server Actions](./04-mutating-data-with-server-actions/README.md) | Write forms that mutate data and invalidate the right cache entries |
| 05 | [Route Handlers & Proxy](./05-route-handlers-and-proxy/README.md) | Expose a JSON API and run request-time logic before a route renders |
| 06 | [Styling, fonts, images & metadata](./06-styling-fonts-images-and-metadata/README.md) | Ship a styled, fast, SEO-correct page |
| 07 | [Error handling, not-found & streaming](./07-error-handling-not-found-and-streaming/README.md) | Handle failure states and understand what streaming does to status codes |
| 08 | [Deployment & capstone](./08-deployment-and-capstone/README.md) | Ship TaskFlow and defend every architectural decision in an interview |
| 09 | [Connecting a real database](./09-connecting-a-real-database/README.md) | Replace the in-memory store with real, persistent SQLite — with no changes to any other stage's code |

## Runnable code

[`examples/taskflow-app`](./examples/taskflow-app/README.md) is the project
every stage builds on: a task manager using route groups, Server Components,
Server Actions, a Route Handler, Proxy, streaming, and Cache Components.

```bash
cd 04-frontend/nextjs/examples/taskflow-app
npm install
npm run dev
```

## Recommended pace

- Do stages 00–02 first; they're the foundation everything else assumes.
- Stages 03–05 are the core of the App Router's server model — take them slowly.
- Stages 06–07 round out a real, shippable page.
- Stage 08 is the capstone — explain the whole architecture out loud, unaided.
- Stage 09 is optional but recommended: it proves the data layer's design (Stage 03) actually holds up by swapping its backing store for real.

At 60–90 minutes a day, this is roughly a two-week course.

## Rules to remember

1. Server Components are the default; add `"use client"` only where you need state, effects, or browser APIs.
2. An uncached read (`fetch`, a database call, `cookies()`, `headers()`) either gets `"use cache"` or a `<Suspense>` boundary — Cache Components will not silently let it block the page.
3. Every mutation is a Server Action, and every Server Action re-validates the exact cache entries it changed.
4. `notFound()` and `redirect()` inside a streamed response cannot change the HTTP status after streaming starts — see Stage 07 before you rely on status codes for anything.
5. Read `node_modules/next/dist/docs/` before trusting a blog post, a course (including this one, months from now), or an AI assistant's memory of "how Next.js works."

## Current baseline

- Next.js 16.3.0, App Router, Turbopack (default for `dev` and `build`)
- React 19.2
- Node.js 22.5+ (Stage 09's `node:sqlite` requires it; earlier stages alone would run on 20.9+)
- TypeScript, strict mode
- Tailwind CSS v4
- Cache Components enabled (`cacheComponents: true`)
- SQLite via `node:sqlite` (Stage 09) — no native dependency, but still an experimental Node API

Check `node_modules/next/dist/docs/` or the official release notes before
copying version numbers into a production repository — this course was
accurate for 16.3.0 the day it was written.

## References

- Bundled, version-matched docs: `node_modules/next/dist/docs/` (any Next.js 16.3+ project)
- [Next.js documentation](https://nextjs.org/docs)
- [React documentation](https://react.dev/)
- [Next.js 16.3 AI improvements blog post](https://nextjs.org/blog/next-16-3-ai-improvements)

## Review

- Last reviewed: 2026-09-14
- Confidence: learning
