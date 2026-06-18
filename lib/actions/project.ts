"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { createProjectSchema } from "@/lib/validations/project"

export type Project = {
  id: string
  title: string
  description: string | null
  status: "ACTIVE" | "ARCHIVED"
  createdAt: Date
}

type ActionResult<T> = { data: T; error?: never } | { data?: never; error: string }

export async function listProjects(): Promise<ActionResult<Project[]>> {
  const session = await auth()
  if (!session?.user) return { error: "Login is required." }

  try {
    const projects = await db.project.findMany({
      orderBy: { createdAt: "desc" },
    })
    return { data: projects as Project[] }
  } catch {
    return { error: "Failed to load projects." }
  }
}

export async function createProject(
  formData: FormData,
): Promise<ActionResult<Project>> {
  const session = await auth()
  if (!session?.user) return { error: "Login is required." }

  const parsed = createProjectSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description") || undefined,
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid project." }
  }

  try {
    const project = await db.project.create({
      data: { ...parsed.data, ownerId: session.user.id },
    })
    return { data: project as Project }
  } catch {
    return { error: "Failed to create project." }
  }
}
