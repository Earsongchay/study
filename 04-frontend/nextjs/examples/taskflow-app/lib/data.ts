import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db/client";

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
};

type TaskRow = { id: string; title: string; completed: number; created_at: number };

function toTask(row: TaskRow): Task {
  return {
    id: row.id,
    title: row.title,
    completed: Boolean(row.completed),
    createdAt: row.created_at,
  };
}

export async function getTasks(): Promise<Task[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("tasks");

  const rows = db.prepare("SELECT * FROM tasks ORDER BY created_at").all() as TaskRow[];
  return rows.map(toTask);
}

export async function getTask(id: string): Promise<Task | undefined> {
  "use cache";
  cacheLife("minutes");
  cacheTag("tasks");

  const row = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id) as TaskRow | undefined;
  return row ? toTask(row) : undefined;
}

/**
 * Deliberately NOT cached — Stage 07 wraps this in <Suspense> to
 * demonstrate streaming uncached data. The artificial delay stands in for
 * a genuinely slower query (an aggregate, a join, a call to another
 * service) — this one is a second, real query against the same database.
 */
export async function getTaskActivity(id: string): Promise<string[]> {
  await new Promise((resolve) => setTimeout(resolve, 1200));
  const row = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id) as TaskRow | undefined;
  return row
    ? ["Task created", row.completed ? "Marked as completed" : "Still in progress"]
    : [];
}

export async function createTask(title: string): Promise<Task> {
  const task: Task = {
    id: crypto.randomUUID(),
    title,
    completed: false,
    createdAt: Date.now(),
  };

  db.prepare(
    "INSERT INTO tasks (id, title, completed, created_at) VALUES (?, ?, ?, ?)",
  ).run(task.id, task.title, 0, task.createdAt);

  return task;
}

export async function toggleTask(id: string): Promise<void> {
  const row = db.prepare("SELECT completed FROM tasks WHERE id = ?").get(id) as
    | { completed: number }
    | undefined;
  if (!row) return;

  db.prepare("UPDATE tasks SET completed = ? WHERE id = ?").run(row.completed ? 0 : 1, id);
}

export async function deleteTask(id: string): Promise<void> {
  db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
}
