import { z } from "zod"

export const createTaskSchema = z.object({
  title: z.string().min(1, "Task title is required").max(100),
  description: z.string().max(500).optional(),
  priority: z.enum(["LOW", "MEDIUM", "HIGH"]).default("MEDIUM"),
  projectId: z.string().min(1, "Project is required"),
  assigneeId: z.string().optional(),
})

export type CreateTaskInput = z.infer<typeof createTaskSchema>
