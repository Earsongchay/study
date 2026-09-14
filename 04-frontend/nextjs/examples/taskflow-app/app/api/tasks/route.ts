import { NextResponse } from "next/server";
import { getTasks } from "@/lib/data";

export async function GET() {
  const tasks = await getTasks();
  return NextResponse.json(tasks);
}
