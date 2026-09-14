# TaskFlow — the running example for the Next.js 16.3 course

A tiny task manager built with the Next.js App Router. Every stage in
[`../../README.md`](../../README.md) references real code from this project —
nothing here is a toy snippet that only exists in a markdown file.

## What it demonstrates

- Route groups, nested layouts, dynamic segments (`app/(marketing)`, `app/(app)`, `app/(app)/tasks/[id]`)
- Server Components fetching data directly (`app/(app)/tasks/page.tsx`)
- Client Components for interactivity (`components/TaskItem.tsx`, `components/AddTaskForm.tsx`)
- **Cache Components**: `"use cache"` + `cacheLife`/`cacheTag` (`lib/data.ts`) and `<Suspense>` for the one deliberately uncached read
- Server Actions for all writes (`app/actions.ts`) with `useActionState`, `useTransition`, and `updateTag`
- A Route Handler (`app/api/tasks/route.ts`) and `proxy.ts` (the file that used to be called Middleware)
- `loading.tsx`, `not-found.tsx`, `error.tsx`, and a nested `<Suspense>` for streaming
- Static and dynamic `metadata` (`export const metadata` vs. `generateMetadata`), `next/font`, and `next/image`
- Tailwind CSS v4
- A **real, persistent SQLite database** via Node's built-in `node:sqlite` (`lib/db/client.ts`) — see Stage 09

## Run it

```bash
cd 04-frontend/nextjs/examples/taskflow-app
npm install
npm run dev
```

Open http://localhost:3000. On first run, `lib/db/client.ts` creates
`taskflow.db` (gitignored) in this folder and seeds it with three tasks —
no separate migration step needed. Requires **Node.js 22.5+** for
`node:sqlite` (you'll see an `ExperimentalWarning` in the terminal; that's
expected — see Stage 09).

```bash
npm run build   # production build
npm start        # run the production build
npm run lint      # ESLint
```

## Project structure

```text
taskflow-app/
├── app/
│   ├── layout.tsx              # root layout: fonts, global metadata
│   ├── not-found.tsx           # app-wide 404
│   ├── globals.css
│   ├── actions.ts               # all Server Actions ("use server")
│   ├── api/tasks/route.ts       # Route Handler: GET /api/tasks
│   ├── (marketing)/
│   │   └── page.tsx             # "/" — landing page, next/image logo
│   └── (app)/
│       ├── layout.tsx           # nav shared by every /tasks route
│       └── tasks/
│           ├── page.tsx         # "/tasks" — list + add form
│           ├── loading.tsx      # route-level loading skeleton
│           └── [id]/
│               ├── page.tsx     # "/tasks/:id" — detail + streamed activity
│               ├── not-found.tsx
│               └── error.tsx
├── components/
│   ├── AddTaskForm.tsx          # Client Component, useActionState
│   ├── TaskItem.tsx             # Client Component, useTransition
│   └── TaskListSkeleton.tsx
├── lib/
│   ├── data.ts                  # data layer — "use cache" + cacheTag per read
│   └── db/client.ts              # node:sqlite connection singleton + schema
├── public/logo.svg
└── proxy.ts                      # formerly middleware.ts
```

Each course stage links back to the exact file(s) it's teaching, so you can
read this project top-to-bottom or jump straight to what a stage covers.
