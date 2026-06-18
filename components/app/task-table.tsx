import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

type TaskRow = {
  id: string
  title: string
  status: "TODO" | "IN_PROGRESS" | "DONE"
  priority: "LOW" | "MEDIUM" | "HIGH"
  createdAt: Date
}

const statusLabel: Record<TaskRow["status"], string> = {
  TODO: "Open",
  IN_PROGRESS: "In progress",
  DONE: "Done",
}

const priorityLabel: Record<TaskRow["priority"], string> = {
  LOW: "Low",
  MEDIUM: "Medium",
  HIGH: "High",
}

export function TaskTable({ tasks }: { tasks: TaskRow[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Priority</TableHead>
          <TableHead>Created</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tasks.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="text-center text-muted-foreground">
              No tasks yet.
            </TableCell>
          </TableRow>
        ) : (
          tasks.map((task) => (
            <TableRow key={task.id}>
              <TableCell className="font-medium">{task.title}</TableCell>
              <TableCell>{statusLabel[task.status]}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    task.priority === "HIGH"
                      ? "destructive"
                      : task.priority === "LOW"
                        ? "secondary"
                        : "default"
                  }
                >
                  {priorityLabel[task.priority]}
                </Badge>
              </TableCell>
              <TableCell>{new Date(task.createdAt).toLocaleDateString()}</TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  )
}
