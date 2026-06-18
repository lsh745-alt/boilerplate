import { db } from "@/lib/db"
import { IssueInbox } from "@/components/app/issue-inbox"

export default async function IssuesPage({
  searchParams,
}: {
  searchParams?: Promise<{ issue?: string }>
}) {
  const resolvedSearchParams = await searchParams

  const [issues, projects, users] = await Promise.all([
    db.task.findMany({
      include: {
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
      },
      orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }],
    }),
    db.project.findMany({
      orderBy: {
        createdAt: "asc",
      },
      select: {
        id: true,
        title: true,
      },
    }),
    db.user.findMany({
      orderBy: {
        name: "asc",
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    }),
  ])

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">Work queue</p>
        <h1 className="text-3xl font-semibold tracking-tight">Issues</h1>
        <p className="max-w-2xl text-sm text-muted-foreground">
          A single screen for tracker, PLM, and manual issues. Create, assign,
          update, and leave notes without bouncing between tools.
        </p>
      </div>

      <IssueInbox
        issues={issues}
        projects={projects}
        users={users}
        selectedIssueId={resolvedSearchParams?.issue}
      />
    </div>
  )
}
