import Link from "next/link"

import {
  addIssueNote,
  createIssue,
  updateIssueAssignee,
  updateIssueStatus,
  type Issue,
} from "@/lib/actions/issue"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type IssueInboxProps = {
  issues: Issue[]
  projects: Array<{ id: string; title: string }>
  users: Array<{ id: string; name: string; email: string }>
  selectedIssueId?: string
}

type IssueNote = {
  id: string
  body: string
  createdAt: Date
  author: {
    name: string
    email: string
  }
}

const statusLabels: Record<Issue["status"], string> = {
  TODO: "Open",
  IN_PROGRESS: "In progress",
  DONE: "Done",
}

const statusVariants: Record<Issue["status"], "secondary" | "default" | "outline"> = {
  TODO: "secondary",
  IN_PROGRESS: "default",
  DONE: "outline",
}

const sourceLabels: Record<Issue["source"], string> = {
  MANUAL: "Manual",
  TRACKER: "Tracker",
  PLM: "PLM",
}

function formatDate(value: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(value)
}

export function IssueInbox({
  issues,
  projects,
  users,
  selectedIssueId,
}: IssueInboxProps) {
  const selectedIssue =
    issues.find((issue) => issue.id === selectedIssueId) ?? issues[0]

  return (
    <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Create issue</CardTitle>
            <CardDescription>
              Capture tracker, PLM, or manual work in one place.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={createIssue} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  placeholder="Battery SOC is reported as full too early"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="projectId">Project</Label>
                  <select
                    id="projectId"
                    name="projectId"
                    defaultValue={projects[0]?.id}
                    className="h-8 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {projects.map((project) => (
                      <option key={project.id} value={project.id}>
                        {project.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="source">Source</Label>
                  <select
                    id="source"
                    name="source"
                    defaultValue="TRACKER"
                    className="h-8 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <option value="MANUAL">Manual</option>
                    <option value="TRACKER">Tracker</option>
                    <option value="PLM">PLM</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="assigneeId">Assignee</Label>
                  <select
                    id="assigneeId"
                    name="assigneeId"
                    defaultValue=""
                    className="h-8 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <option value="">Unassigned</option>
                    {users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="externalRef">External ref</Label>
                  <Input id="externalRef" name="externalRef" placeholder="PLM-2187" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="What is happening, why it matters, and what the expected behavior is."
                />
              </div>

              <Button type="submit" className="w-full">
                Create issue
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Inbox</CardTitle>
            <CardDescription>{issues.length} issues queued for handling.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {issues.map((issue) => {
              const isSelected = issue.id === selectedIssue?.id
              return (
                <Link
                  key={issue.id}
                  href={`/issues?issue=${issue.id}`}
                  className={[
                    "block rounded-xl border p-3 transition-colors hover:bg-muted/50",
                    isSelected ? "border-foreground bg-muted/40" : "border-border",
                  ].join(" ")}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium leading-tight">{issue.title}</p>
                        <Badge variant={statusVariants[issue.status]}>
                          {statusLabels[issue.status]}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {sourceLabels[issue.source]} · {issue.project.title}
                      </p>
                    </div>
                    <span className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
                      {issue.assignee?.name ?? "Unassigned"}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{issue.externalRef ?? "No external ref"}</span>
                    <span>{formatDate(issue.updatedAt)}</span>
                  </div>
                </Link>
              )
            })}
          </CardContent>
        </Card>
      </div>

      <div>
        {selectedIssue ? (
          <Card className="h-full">
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-2">
                  <CardTitle>{selectedIssue.title}</CardTitle>
                  <CardDescription>
                    {selectedIssue.project.title} · {sourceLabels[selectedIssue.source]}
                  </CardDescription>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant={statusVariants[selectedIssue.status]}>
                    {statusLabels[selectedIssue.status]}
                  </Badge>
                  <Badge variant="outline">
                    {selectedIssue.externalRef ?? "No ref"}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
                <div className="space-y-4">
                  <div className="rounded-xl border bg-muted/20 p-4">
                    <p className="text-sm font-medium">Description</p>
                    <p className="mt-2 whitespace-pre-wrap text-sm text-muted-foreground">
                      {selectedIssue.description ?? "No description provided."}
                    </p>
                  </div>

                  <div className="space-y-3 rounded-xl border p-4">
                    <p className="text-sm font-medium">Quick status change</p>
                    <div className="flex flex-wrap gap-2">
                      {(["TODO", "IN_PROGRESS", "DONE"] as const).map((status) => (
                        <form key={status} action={updateIssueStatus}>
                          <input type="hidden" name="issueId" value={selectedIssue.id} />
                          <input type="hidden" name="status" value={status} />
                          <Button
                            type="submit"
                            variant={selectedIssue.status === status ? "default" : "outline"}
                            size="sm"
                          >
                            {statusLabels[status]}
                          </Button>
                        </form>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 rounded-xl border p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium">Assignee</p>
                      <span className="text-xs text-muted-foreground">
                        Currently {selectedIssue.assignee?.name ?? "unassigned"}
                      </span>
                    </div>
                    <form action={updateIssueAssignee} className="space-y-3">
                      <input type="hidden" name="issueId" value={selectedIssue.id} />
                      <select
                        name="assigneeId"
                        defaultValue={selectedIssue.assigneeId ?? ""}
                        className="h-8 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        <option value="">Unassigned</option>
                        {users.map((user) => (
                          <option key={user.id} value={user.id}>
                            {user.name}
                          </option>
                        ))}
                      </select>
                      <Button type="submit" size="sm">
                        Save assignee
                      </Button>
                    </form>
                  </div>
                </div>

                <div className="space-y-4 rounded-xl border p-4">
                  <p className="text-sm font-medium">Activity</p>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-muted-foreground">Source</span>
                      <span>{sourceLabels[selectedIssue.source]}</span>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-muted-foreground">Project</span>
                      <span>{selectedIssue.project.title}</span>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-muted-foreground">Created</span>
                      <span>{formatDate(selectedIssue.createdAt)}</span>
                    </div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-muted-foreground">Updated</span>
                      <span>{formatDate(selectedIssue.updatedAt)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 rounded-xl border p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">Notes</p>
                  <span className="text-xs text-muted-foreground">
                    {selectedIssue.notes.length} entries
                  </span>
                </div>
                <form action={addIssueNote} className="space-y-3">
                  <input type="hidden" name="issueId" value={selectedIssue.id} />
                  <Textarea
                    name="body"
                    placeholder="Add the next action, blocker, or explanation."
                  />
                  <Button type="submit" size="sm">
                    Add note
                  </Button>
                </form>
                <div className="space-y-3">
                  {(selectedIssue.notes as IssueNote[]).length === 0 ? (
                    <p className="text-sm text-muted-foreground">No notes yet.</p>
                  ) : (
                    (selectedIssue.notes as IssueNote[]).map((note: IssueNote) => (
                      <div key={note.id} className="rounded-lg bg-muted/30 p-3">
                        <div className="mb-2 flex items-center justify-between gap-3 text-xs text-muted-foreground">
                          <span>
                            {note.author.name} · {note.author.email}
                          </span>
                          <span>{formatDate(note.createdAt)}</span>
                        </div>
                        <p className="whitespace-pre-wrap text-sm">{note.body}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="flex h-full items-center justify-center">
            <CardContent className="py-20 text-center">
              <p className="text-lg font-medium">No issues yet</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Create the first issue to start the queue.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
