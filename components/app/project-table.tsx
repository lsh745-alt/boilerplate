import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

type ProjectRow = {
  id: string
  title: string
  status: "ACTIVE" | "ARCHIVED"
  createdAt: Date
}

const statusLabel: Record<ProjectRow["status"], string> = {
  ACTIVE: "Active",
  ARCHIVED: "Archived",
}

export function ProjectTable({ projects }: { projects: ProjectRow[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Project</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Created</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projects.length === 0 ? (
          <TableRow>
            <TableCell colSpan={3} className="text-center text-muted-foreground">
              No projects yet.
            </TableCell>
          </TableRow>
        ) : (
          projects.map((project) => (
            <TableRow key={project.id}>
              <TableCell className="font-medium">{project.title}</TableCell>
              <TableCell>
                <Badge variant={project.status === "ACTIVE" ? "default" : "secondary"}>
                  {statusLabel[project.status]}
                </Badge>
              </TableCell>
              <TableCell>{new Date(project.createdAt).toLocaleDateString()}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
