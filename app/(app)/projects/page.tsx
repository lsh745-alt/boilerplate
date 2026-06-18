import { db } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function ProjectsPage() {
  const projectsRaw = await db.project.findMany({
    orderBy: {
      createdAt: "asc",
    },
    include: {
      _count: {
        select: {
          tasks: true,
        },
      },
    },
  })

  const projects = projectsRaw as Array<{
    id: string
    title: string
    description: string | null
    createdAt: Date
    _count: { tasks: number }
  }>

  return (
    <div className="space-y-6 text-slate-50">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm font-medium text-slate-400">Work streams</p>
          <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
          <p className="max-w-2xl text-sm text-slate-300">
            Keep the inbox grouped by stream so teams can work from the same
            naming and ownership model.
          </p>
        </div>
        <Button variant="secondary">Add project</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} className="bg-white/5">
            <CardHeader>
              <CardTitle className="text-white">{project.title}</CardTitle>
              <CardDescription className="text-slate-400">
                {project.description ?? "No description"}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between text-sm text-slate-300">
              <span>{project._count.tasks} issues</span>
              <span>{new Date(project.createdAt).toLocaleDateString()}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
