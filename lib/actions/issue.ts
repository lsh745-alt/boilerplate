"use server"

import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import {
  addIssueNoteSchema,
  createIssueSchema,
  updateIssueAssigneeSchema,
  updateIssueStatusSchema,
} from "@/lib/validations/issue"
import { revalidatePath } from "next/cache"
import type { Prisma } from "@prisma/client"

const issueInclude = {
  project: true,
  assignee: {
    select: {
      id: true,
      name: true,
      email: true,
    },
  },
  notes: {
    orderBy: {
      createdAt: "asc",
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
    },
  },
} satisfies Prisma.TaskInclude

export type Issue = {
  id: string
  title: string
  description: string | null
  status: "TODO" | "IN_PROGRESS" | "DONE"
  priority: "LOW" | "MEDIUM" | "HIGH"
  source: "MANUAL" | "TRACKER" | "PLM"
  externalRef: string | null
  createdAt: Date
  updatedAt: Date
  project: {
    id: string
    title: string
  }
  assignee: {
    id: string
    name: string
    email: string
  } | null
  assigneeId: string | null
  notes: Array<{
    id: string
    body: string
    createdAt: Date
    author: {
      id: string
      name: string
      email: string
    }
  }>
}

function revalidateIssuePages() {
  revalidatePath("/issues")
  revalidatePath("/dashboard")
  revalidatePath("/tasks")
}

export async function listIssues(): Promise<Issue[]> {
  const session = await auth()
  if (!session?.user) return []

  try {
    const issues = await db.task.findMany({
      include: issueInclude,
      orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }],
    })

    return issues
  } catch {
    return []
  }
}

export async function createIssue(
  formData: FormData,
): Promise<void> {
  const session = await auth()
  if (!session?.user) return

  const parsed = createIssueSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description") || undefined,
    projectId: formData.get("projectId"),
    source: formData.get("source") || "MANUAL",
    externalRef: formData.get("externalRef") || undefined,
    assigneeId: formData.get("assigneeId") || undefined,
  })

  if (!parsed.success) {
    return
  }

  try {
    await db.task.create({
      data: {
        ...parsed.data,
        status: "TODO",
      },
      include: issueInclude,
    })

    revalidateIssuePages()
  } catch {
    return
  }
}

export async function updateIssueStatus(
  formData: FormData,
): Promise<void> {
  const session = await auth()
  if (!session?.user) return

  const parsed = updateIssueStatusSchema.safeParse({
    issueId: formData.get("issueId"),
    status: formData.get("status"),
  })

  if (!parsed.success) {
    return
  }

  try {
    await db.task.update({
      where: { id: parsed.data.issueId },
      data: { status: parsed.data.status },
      include: issueInclude,
    })

    revalidateIssuePages()
  } catch {
    return
  }
}

export async function updateIssueAssignee(
  formData: FormData,
): Promise<void> {
  const session = await auth()
  if (!session?.user) return

  const parsed = updateIssueAssigneeSchema.safeParse({
    issueId: formData.get("issueId"),
    assigneeId: formData.get("assigneeId") || undefined,
  })

  if (!parsed.success) {
    return
  }

  try {
    await db.task.update({
      where: { id: parsed.data.issueId },
      data: { assigneeId: parsed.data.assigneeId ?? null },
      include: issueInclude,
    })

    revalidateIssuePages()
  } catch {
    return
  }
}

export async function addIssueNote(
  formData: FormData,
): Promise<void> {
  const session = await auth()
  if (!session?.user) return

  const parsed = addIssueNoteSchema.safeParse({
    issueId: formData.get("issueId"),
    body: formData.get("body"),
  })

  if (!parsed.success) {
    return
  }

  try {
    await db.taskNote.create({
      data: {
        taskId: parsed.data.issueId,
        body: parsed.data.body,
        authorId: session.user.id,
      },
    })

    const issue = await db.task.findUnique({
      where: { id: parsed.data.issueId },
      include: issueInclude,
    })

    if (!issue) {
      return
    }

    revalidateIssuePages()
  } catch {
    return
  }
}
