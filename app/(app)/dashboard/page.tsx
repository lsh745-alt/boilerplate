import { db } from "@/lib/db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

function statValue(total: number, done: number) {
  const remaining = total - done
  return { total, done, remaining }
}

export default async function DashboardPage() {
  const [issuesRaw, projects, users] = await Promise.all([
    db.task.findMany({
      select: {
        id: true,
        status: true,
        source: true,
        updatedAt: true,
      },
      orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }],
    }),
    db.project.count(),
    db.user.count(),
  ])

  const issues = issuesRaw as Array<{
    status: "TODO" | "IN_PROGRESS" | "DONE"
    source: "MANUAL" | "TRACKER" | "PLM"
    updatedAt: Date
  }>

  const openCount = issues.filter((issue) => issue.status !== "DONE").length
  const doneCount = issues.filter((issue) => issue.status === "DONE").length
  const trackerCount = issues.filter((issue) => issue.source === "TRACKER").length
  const plmCount = issues.filter((issue) => issue.source === "PLM").length
  const stats = statValue(issues.length, doneCount)

  return (
    <div className="space-y-6 text-slate-50">
      <div className="space-y-2">
        <p className="text-sm font-medium text-slate-400">Overview</p>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="max-w-2xl text-sm text-slate-300">
          A lightweight read on queue pressure before you dive into the inbox.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <Card className="bg-white/5">
          <CardHeader>
            <CardDescription className="text-slate-400">Open issues</CardDescription>
            <CardTitle className="text-3xl text-white">{openCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-white/5">
          <CardHeader>
            <CardDescription className="text-slate-400">Resolved</CardDescription>
            <CardTitle className="text-3xl text-white">{doneCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-white/5">
          <CardHeader>
            <CardDescription className="text-slate-400">Projects</CardDescription>
            <CardTitle className="text-3xl text-white">{projects}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-white/5">
          <CardHeader>
            <CardDescription className="text-slate-400">Users</CardDescription>
            <CardTitle className="text-3xl text-white">{users}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="bg-white/5">
          <CardHeader>
            <CardDescription className="text-slate-400">Remaining queue</CardDescription>
            <CardTitle className="text-2xl text-white">{stats.remaining}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-300">
            Issues still waiting for someone to own them.
          </CardContent>
        </Card>
        <Card className="bg-white/5">
          <CardHeader>
            <CardDescription className="text-slate-400">Tracker intake</CardDescription>
            <CardTitle className="text-2xl text-white">{trackerCount}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-300">
            Items that entered through the issue tracker.
          </CardContent>
        </Card>
        <Card className="bg-white/5">
          <CardHeader>
            <CardDescription className="text-slate-400">PLM intake</CardDescription>
            <CardTitle className="text-2xl text-white">{plmCount}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-300">
            Items handed off from PLM.
          </CardContent>
        </Card>
      </div>

      <Card className="bg-white/5">
        <CardHeader>
          <CardTitle className="text-white">Queue posture</CardTitle>
          <CardDescription className="text-slate-400">
            The goal is to keep the queue short enough that nothing gets buried.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Badge variant={openCount === 0 ? "outline" : "secondary"}>
            {openCount === 0 ? "Queue is clear" : "Queue needs attention"}
          </Badge>
          <Badge variant="outline">{stats.total} total</Badge>
          <Badge variant="outline">{stats.done} resolved</Badge>
        </CardContent>
      </Card>
    </div>
  )
}
