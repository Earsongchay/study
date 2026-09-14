# Stage 09 — Connecting a Real Database

## Goal

Replace `lib/data.ts`'s in-memory array with a real, persistent SQLite
database, without changing a single line anywhere else in the app — and
along the way, hit (and fix) two real problems a database connection
actually causes in a Next.js app.

## Why the in-memory array had to go

Every earlier stage's `lib/data.ts` kept `tasks` as a plain array in
module scope. That was a deliberate simplification, not a real database:
restart the dev server and it resets to the three seed tasks. A real
product needs the data to survive a restart, a deploy, and (eventually)
running on more than one server process at once.

## Choosing how to connect — and a real mistake along the way

The obvious choice for a small, self-contained course project is SQLite:
no separate server process to run, just a file. The first attempt at this
stage used the most popular npm package for it, `better-sqlite3`, together
with the Drizzle ORM. It installed cleanly, `next build` compiled — and
then crashed:

```text
Error: Failed to collect page data for /tasks/[id]
  [cause]: ... at module evaluation (lib/db/client.ts:15:4)
```

Isolating it outside of Next.js entirely confirmed it wasn't a Next.js
problem at all:

```bash
$ node -e "require('better-sqlite3')(...)"
Segmentation fault
```

`better-sqlite3` is a **native addon** — it ships a compiled binary for
your specific OS, CPU architecture, and Node version. When that binary
doesn't match the environment exactly, you don't get a clean error; you
get a segfault, on this machine, in this Node version, regardless of what
your code says. That's a real, general risk of native dependencies, not
specific to databases — and it's exactly the kind of thing worth catching
before you build a whole course's example around it.

The fix: Node.js 22.5+ ships a **built-in** SQLite module, `node:sqlite`,
with no native addon to mismatch. TaskFlow uses that instead. It's still
marked experimental (you'll see an `ExperimentalWarning` in the terminal —
expected, not a bug), but it removes an entire category of "works on my
machine" risk. If you need a battle-tested driver on an older Node
version, `better-sqlite3` is still a completely reasonable choice for
plenty of projects — just know what class of failure to expect from it if
something's off in the environment.

## The connection: one shared singleton, not one per request

```ts
// lib/db/client.ts
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

export const db = new DatabaseSync(path.join(process.cwd(), "taskflow.db"));

db.exec("PRAGMA busy_timeout = 5000");
db.exec("PRAGMA journal_mode = WAL");
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL
  )
`);

const seed = db.prepare(
  "INSERT OR IGNORE INTO tasks (id, title, completed, created_at) VALUES (?, ?, ?, ?)",
);
seed.run("1", "Learn the App Router", 1, Date.now() - 1000 * 60 * 60 * 24 * 2);
seed.run("2", "Understand Server Components", 0, Date.now() - 1000 * 60 * 60 * 24);
seed.run("3", "Ship a Server Action", 0, Date.now());
```

`export const db` at module scope is the same pattern you'd use for a
pooled Postgres or MySQL client: **one shared connection, created once,
reused by every request** — not a new connection opened per request,
which would exhaust a real database's connection limit under load almost
immediately.

## The second real problem: multiple processes, one file

The first version of this file (without `busy_timeout` or `OR IGNORE`)
crashed the build with a different error:

```text
Error: database is locked
  errcode: 5, errstr: 'database is locked'
```

The cause: `next build` runs **several worker processes** in parallel
("Collecting page data using 7 workers"), and each one imports
`lib/db/client.ts` independently — so several separate OS processes tried
to create the table and seed it at almost the same moment. A module-scope
singleton only shares a connection *within one process*; it says nothing
about several processes touching the same file at once.

Two changes fixed it, and both generalize well beyond SQLite:

1. **`PRAGMA busy_timeout = 5000`** tells SQLite to wait (up to 5 seconds)
   for a lock instead of failing immediately — the direct equivalent of a
   sensible connection-acquire timeout on a pooled client.
2. **`INSERT OR IGNORE`** instead of "check if empty, then insert" makes
   the seed step safe to run concurrently from multiple processes: if two
   processes both decide the table is empty and both try to insert task
   `"1"`, the second insert is silently ignored instead of crashing on a
   primary-key conflict.

## The data layer: identical shape, real queries

```ts
// lib/data.ts
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db/client";

export type Task = { id: string; title: string; completed: boolean; createdAt: number };

export async function getTasks(): Promise<Task[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("tasks");

  const rows = db.prepare("SELECT * FROM tasks ORDER BY created_at").all();
  return rows.map(toTask);
}

export async function createTask(title: string): Promise<Task> {
  const task: Task = { id: crypto.randomUUID(), title, completed: false, createdAt: Date.now() };
  db.prepare("INSERT INTO tasks (id, title, completed, created_at) VALUES (?, ?, ?, ?)")
    .run(task.id, task.title, 0, task.createdAt);
  return task;
}
// toggleTask and deleteTask follow the same shape — see the file directly.
```

Compare this to Stage 03's version: the function names, parameter types,
return types, and every `"use cache"`/`cacheLife`/`cacheTag` line are
**identical**. Nothing in `app/actions.ts`, any page, or any component
needed to change — they only ever called `getTasks()`, `createTask()`, and
so on, never the array directly. This is the entire point of putting a
data-access layer in `lib/` in the first place: the storage backend is an
implementation detail behind it.

## Proof: it survives a real restart

```bash
$ curl -s http://localhost:3000/api/tasks | grep -o 'Learn the App Router'
Learn the App Router

# create a task, then kill the server process entirely and start a new one

$ curl -s http://localhost:3000/api/tasks
[{"id":"1","title":"Learn the App Router", ...},
 ...,
 {"id":"aa0ab832-...","title":"Persisted across restarts","createdAt":1789383555598}]
```

The new task is still there after a full process restart — something the
in-memory array from every earlier stage could never do.

## When you'd reach for an ORM instead

TaskFlow writes raw SQL through prepared statements on purpose — for one
table and five queries, an ORM would be more ceremony than it's worth for
a course. Once a schema has several related tables and changes over time,
tools like **Drizzle** or **Prisma** earn their cost: type-safe queries
generated from your schema, and versioned **migration files** instead of
a `CREATE TABLE IF NOT EXISTS` you hand-maintain forever. If you reach for
one, the shape of `lib/data.ts` doesn't change — you're still writing
`"use cache"`-wrapped functions with the same signatures; only what's
inside them does.

## Beyond SQLite: connection pooling

SQLite is a file, not a client/server database, so there's no pool to
size — the whole "connection" question is just "don't open a new file
handle per request." A real Postgres or MySQL database is different: each
connection has real server-side cost, and a busy Next.js deployment can
open far more connections than the database allows — a well-known problem
specifically in serverless environments, where each invocation can spin
up its own connection. The fix there is the same *shape* as this stage's
singleton, scaled up: a connection **pool** (a fixed number of reusable
connections, shared across requests) or a pooling proxy in front of the
database (PgBouncer, or a serverless-aware driver built for exactly this
problem). The principle carries over even though the mechanism doesn't:
share connections deliberately; don't let request volume dictate how many
you open.

## Check yourself

<details>
<summary>1. Why did <code>better-sqlite3</code> crash on this machine, and why is that a category of problem separate from anything about SQL or Next.js?</summary>

It's a native addon shipping a precompiled binary for a specific OS/architecture/Node version. A mismatch produces a segfault, not a clean JavaScript error — a general native-dependency risk, reproducible even in a plain Node script with no Next.js involved.
</details>

<details>
<summary>2. Why did the build fail with "database is locked" even though <code>db</code> is a module-scope singleton?</summary>

<code>next build</code> runs several worker <em>processes</em> in parallel, and each process gets its own instance of the module-scope singleton — a singleton only shares a connection within one process, not across the several separate OS processes the build spawns.
</details>

<details>
<summary>3. Why does <code>INSERT OR IGNORE</code> fix the seeding race in a way that "check the count, then insert if zero" doesn't?</summary>

The check-then-insert approach has a race window: two processes can both see an empty table and both attempt to insert the same seed rows, causing a primary-key conflict. <code>INSERT OR IGNORE</code> makes each individual insert safe to repeat — a conflicting insert is silently skipped rather than crashing.
</details>

<details>
<summary>4. Why didn't any page, action, or component need to change when the data layer switched from an array to SQLite?</summary>

Every caller only ever imported functions from <code>lib/data.ts</code> (<code>getTasks</code>, <code>createTask</code>, etc.), never the underlying storage directly. Keeping the same function names, parameters, and return types across the change is what makes the storage backend an implementation detail rather than something the rest of the app depends on.
</details>

<details>
<summary>5. Why doesn't SQLite need a connection pool the way a production Postgres database typically does?</summary>

SQLite is an embedded, single-file database accessed via one process-local connection, not a separate server processes connect to over the network. Postgres/MySQL connections have real server-side cost and a hard limit, which is what makes pooling (or a pooling proxy) necessary once request volume is high enough — especially in serverless environments where each invocation could otherwise open its own connection.
</details>

## Feynman prompt

Explain, without looking, why swapping the entire storage backend of
TaskFlow required editing exactly two files (`lib/db/client.ts` and
`lib/data.ts`) and nothing else — and connect that directly to a design
decision made all the way back in Stage 00, not just to this stage.

## Exercises

- [ ] Reproduce the native-addon crash yourself: install `better-sqlite3` in a scratch project and require it in a bare `node -e` script, to see the failure mode this stage describes independent of Next.js.
- [ ] Temporarily remove `busy_timeout` and revert the seed step to a count-check, then run `npm run build` a few times in a row until you reproduce the lock error yourself.
- [ ] Add a fourth column (`priority`) to the schema, migrate it by hand (an `ALTER TABLE` in `client.ts`), and update `Task`/`toTask` to match — then notice how much of this a real migration tool would have automated.
- [ ] Read the "database is locked" and "busy_timeout" sections of SQLite's own documentation (not Next.js's) — this specific failure mode is a SQLite concurrency property, not a framework one.

## Review again

Explain, from memory, the two separate real bugs this stage walked
through and their fixes — not just "it works now," but why each fix was
the correct one. Revisit this stage again in 1 day, in 1 week, and in
1 month.
