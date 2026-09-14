# Stage 00 — Mental Model & Project Setup

## Goal

Understand what Next.js actually adds on top of React, create a real
project, and know what every generated file does before writing any
feature code.

## The one-paragraph mental model

React gives you components. Next.js gives you everything a component-based
UI needs to become a real product: a router based on your folder
structure, a place to fetch data on the server (close to your database,
without shipping secrets to the browser), a way to mutate that data, a
build pipeline, and a production server — all wired together by
convention instead of configuration you write by hand. The central idea in
the **App Router** (the `app/` directory, as opposed to the older `pages/`
directory) is that **components are Server Components by default**: they
run only on the server, can talk to a database directly, and never ship
their code to the browser. You opt specific components *into* the browser
with `"use client"` only when you need interactivity. Everything else in
this course is really just consequences of that one decision.

## Create the project

TaskFlow, the project this whole course builds on, was created like this:

```bash
npx create-next-app@latest taskflow-app \
  --typescript --tailwind --eslint --app --turbopack \
  --import-alias "@/*" --no-src-dir
```

That gives you: TypeScript, Tailwind CSS v4, ESLint, the App Router (not
the legacy Pages Router), Turbopack as the bundler, and an `app/` directory
at the project root instead of nested inside `src/`.

## A feature unique to installing Next.js 16.3+: docs travel with the package

This is worth knowing on day one, independent of anything else in this
course. Installing `next@16.3.0` bundles the **exact, version-matched
documentation** inside the package itself:

```bash
find node_modules/next/dist/docs -type f | wc -l
# 444 (for 16.3.0 — the number changes release to release)
```

`next dev` also auto-generates an `AGENTS.md` (and a `CLAUDE.md` that just
points at it) in your project root, telling AI coding assistants to read
those bundled docs instead of relying on training data that may already be
stale — Next.js changes fast enough that this matters (see the callout at
the top of this course's own README for two examples we hit while writing
it). You can turn this off with `agentRules: false` in `next.config.ts` if
you don't want it, but there's little reason to: the docs it points at are
the same ones this course was fact-checked against.

## Project structure

```text
taskflow-app/
├── app/                # routes — folders map to URL segments
│   ├── layout.tsx       # root layout: html/body, fonts, global metadata
│   ├── page.tsx          # would be "/", but see route groups in Stage 01
│   ├── globals.css
│   └── actions.ts        # Server Actions (Stage 04)
├── components/          # shared UI components
├── lib/                 # data access, framework-agnostic helpers
├── public/              # static files served as-is
├── next.config.ts        # framework configuration
├── proxy.ts              # optional request-time logic (Stage 05)
├── tsconfig.json
└── package.json
```

Next.js is deliberately unopinionated about `components/` and `lib/` — those
names have no special meaning to the framework. What *is* special is
anything inside `app/`: a folder becomes a URL segment, and specific
filenames (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`,
`not-found.tsx`, `route.ts`) trigger specific framework behavior. Full
convention reference: `node_modules/next/dist/docs/01-app/01-getting-started/02-project-structure.md`.

## Code: the files that matter before you write a single route

```json
// package.json (scripts)
{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  }
}
```

```ts
// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
};

export default nextConfig;
```

`cacheComponents: true` is TaskFlow's only non-default configuration line
in this file, and it's arguably the most consequential one in the entire
course — Stage 03 is built around what it changes. Everything else in
`next.config.ts` was left at its default on purpose: Next.js's defaults are
tuned by the framework authors and are rarely worth overriding until you
have a specific, measured reason.

```json
// tsconfig.json (the parts that matter)
{
  "compilerOptions": {
    "strict": true,
    "moduleResolution": "bundler",
    "paths": { "@/*": ["./*"] }
  }
}
```

`strict: true` is deliberately kept on. The `@/*` path alias is what lets
every file in this course write `import { getTasks } from "@/lib/data"`
instead of `../../../lib/data`.

## Run it

```bash
npm install
npm run dev
```

Turbopack is the default bundler for both `next dev` and `next build` in
16.3 — you'll see `▲ Next.js 16.3.0 (Turbopack)` printed when either
command starts.

## What developers often miss

1. **The generated project is a starting point, not a finished contract.**
   `cacheComponents`, ESLint rules, and image/font optimization are all
   configured for you, but nothing stops you from writing a component that
   defeats them (a `<img>` tag instead of `next/image`, an uncached fetch
   with no `<Suspense>` boundary — Stage 03 covers exactly what happens
   then).
2. **`next.config.ts` changes require a restart.** Unlike route files,
   editing this file is not picked up by Turbopack's hot reload.
3. **The bundled docs are the fastest way to resolve a disagreement**
   between what you remember, what a tutorial says, and what the installed
   version actually does. Reach for `node_modules/next/dist/docs/` before
   guessing.

## Check yourself

<details>
<summary>1. What is the default rendering location for a component inside <code>app/</code>, and what directive changes that?</summary>

The server — every component in `app/` is a Server Component by default. Adding `"use client"` at the top of a file makes it (and everything it imports) part of the client bundle instead.
</details>

<details>
<summary>2. Why does <code>next.config.ts</code> need a dev server restart to take effect, unlike editing a page file?</summary>

Configuration is read once when the Next.js process starts, before any routes are compiled; route files are recompiled on demand by Turbopack's file watcher, but the config itself isn't part of that watch loop.
</details>

<details>
<summary>3. Where would you look to check whether a specific API still behaves the way a six-month-old tutorial describes?</summary>

`node_modules/next/dist/docs/` inside the actual project — it's the documentation matched to the exact installed version, generated and bundled by the `next` package itself.
</details>

<details>
<summary>4. What does the <code>@/*</code> path alias in <code>tsconfig.json</code> let you write, and why is it configured before any feature code exists?</summary>

It lets any file import from the project root as <code>@/lib/data</code> instead of a relative path like <code>../../lib/data</code>. It's set up in the initial scaffold because changing an import alias later means touching every file that imports anything.
</details>

## Feynman prompt

Explain, in your own words and without looking back at this page, what
"Server Components by default" actually means for where code executes and
what ends up in the browser's JavaScript bundle. If you can't explain why
that matters for a secret API key, re-read the mental model section above.

## Exercises

- [ ] Create the project yourself with the exact `create-next-app` command above.
- [ ] Run `find node_modules/next/dist/docs -type f | wc -l` and open two files at random.
- [ ] Delete `AGENTS.md`, run `npm run dev` once, and confirm Next.js recreates it.
- [ ] Change `cacheComponents` to `false` in `next.config.ts`, restart `next dev`, and note that the change requires a restart, not just a save.

## Review again

Explain the mental model paragraph out loud before rereading it. Then
answer the Check Yourself questions from memory. Revisit this stage again
in 1 day, in 1 week, and in 1 month.
