"use server";

import { updateTag } from "next/cache";
import { createTask, deleteTask, toggleTask } from "@/lib/data";

export type FormState = { error?: string };

export async function createTaskAction(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const title = String(formData.get("title") ?? "").trim();

  if (title.length < 3) {
    return { error: "Title must be at least 3 characters." };
  }

  await createTask(title);
  updateTag("tasks");
  return {};
}

export async function toggleTaskAction(id: string) {
  await toggleTask(id);
  updateTag("tasks");
}

export async function deleteTaskAction(id: string) {
  await deleteTask(id);
  updateTag("tasks");
}
