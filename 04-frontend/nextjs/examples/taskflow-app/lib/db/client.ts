import path from "node:path";
import { DatabaseSync } from "node:sqlite";

/**
 * A module-scope singleton — one shared connection per process, not one
 * opened per request. SQLite is a single file, not a client/server
 * database, so there's no connection pool to size here — but "one shared
 * connection, reused" is the same principle you'd apply to a pooled
 * Postgres/MySQL client in production. See Stage 09 for why opening a new
 * connection per request is the mistake this singleton avoids.
 *
 * Next.js's build and dev server run several worker *processes*, each of
 * which imports this module independently — so several separate
 * connections to the same file can genuinely race on first startup.
 * `busy_timeout` makes SQLite wait out a brief lock instead of throwing,
 * and `INSERT OR IGNORE` makes the seed step safe to run more than once.
 */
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
