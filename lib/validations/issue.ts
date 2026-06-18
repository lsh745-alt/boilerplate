import { z } from "zod"

export const issueSourceValues = ["MANUAL", "TRACKER", "PLM"] as const
export const issueStatusValues = ["TODO", "IN_PROGRESS", "DONE"] as const

export const createIssueSchema = z.object({
  title: z.string().min(1, "Issue title is required").max(120),
  description: z.string().max(1000).optional(),
  projectId: z.string().min(1, "Project is required"),
  source: z.enum(issueSourceValues).default("MANUAL"),
  externalRef: z.string().max(120).optional(),
  assigneeId: z.string().optional(),
})

export const updateIssueStatusSchema = z.object({
  issueId: z.string().min(1),
  status: z.enum(issueStatusValues),
})

export const updateIssueAssigneeSchema = z.object({
  issueId: z.string().min(1),
  assigneeId: z.string().optional(),
})

export const addIssueNoteSchema = z.object({
  issueId: z.string().min(1),
  body: z.string().min(1, "Note is required").max(1000),
})

export type CreateIssueInput = z.infer<typeof createIssueSchema>
export type UpdateIssueStatusInput = z.infer<typeof updateIssueStatusSchema>
export type UpdateIssueAssigneeInput = z.infer<typeof updateIssueAssigneeSchema>
export type AddIssueNoteInput = z.infer<typeof addIssueNoteSchema>
