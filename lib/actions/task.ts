"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { createTaskSchema } from "@/lib/validations/task"

export type Task = {
  id: string
  title: string
  description: string | null
  status: "TODO" | "IN_PROGRESS" | "DONE"
  priority: "LOW" | "MEDIUM" | "HIGH"
  createdAt: Date
}

type ActionResult<T> = { data: T; error?: never } | { data?: never; error: string }

export async function listTasks(projectId?: string): Promise<ActionResult<Task[]>> {
  const session = await auth()
  if (!session?.user) return { error: "Login is required." }

  try {
    const tasks = await db.task.findMany({
      where: projectId ? { projectId } : undefined,
      orderBy: { createdAt: "desc" },
    })
    return { data: tasks as Task[] }
  } catch {
    return { error: "Failed to load tasks." }
  }
}

export async function createTask(
  formData: FormData,
): Promise<ActionResult<Task>> {
  const session = await auth()
  if (!session?.user) return { error: "Login is required." }

  const parsed = createTaskSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description") || undefined,
    priority: formData.get("priority") || "MEDIUM",
    projectId: formData.get("projectId"),
    assigneeId: formData.get("assigneeId") || undefined,
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid task." }
  }

  try {
    const task = await db.task.create({ data: parsed.data })
    return { data: task as Task }
  } catch {
    return { error: "Failed to create task." }
  }
}
