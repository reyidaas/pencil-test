import { Search, Columns3, MoreHorizontal } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import { Input } from '#/components/ui/input'
import { Progress } from '#/components/ui/progress'
import { Checkbox } from '#/components/ui/checkbox'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/components/ui/table'
import { cn } from '#/lib/utils'
import type { Task, TaskStatus, TaskPriority } from './types'

const STATUS_STYLES: Record<TaskStatus, string> = {
  'In Progress': 'bg-primary/20 text-primary border-0 hover:bg-primary/20',
  'To Do': 'bg-muted text-muted-foreground border-0 hover:bg-muted',
  Review: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
  Done: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
}

const PRIORITY_STYLES: Record<TaskPriority, string> = {
  Urgent: 'bg-destructive/15 text-destructive border-0 hover:bg-destructive/15',
  High: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
  Medium: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
  Low: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
}

const TASKS: Task[] = [
  {
    id: '1',
    name: 'Design homepage wireframe',
    project: 'Website Redesign',
    status: 'In Progress',
    priority: 'High',
    dueDate: 'Mar 12, 2026',
    progress: 70,
  },
  {
    id: '2',
    name: 'Fix login API endpoint',
    project: 'API Integration',
    status: 'In Progress',
    priority: 'Urgent',
    dueDate: 'Mar 10, 2026',
    progress: 50,
    overdue: true,
  },
  {
    id: '3',
    name: 'Write unit tests for auth',
    project: 'Security Audit',
    status: 'To Do',
    priority: 'Medium',
    dueDate: 'Mar 18, 2026',
    progress: 0,
  },
  {
    id: '4',
    name: 'Update database schema',
    project: 'Data Migration',
    status: 'In Progress',
    priority: 'High',
    dueDate: 'Mar 14, 2026',
    progress: 40,
  },
  {
    id: '5',
    name: 'Create onboarding flow',
    project: 'Mobile App v2.0',
    status: 'To Do',
    priority: 'Medium',
    dueDate: 'Mar 22, 2026',
    progress: 0,
  },
  {
    id: '6',
    name: 'Optimize query performance',
    project: 'Analytics Dashboard',
    status: 'Review',
    priority: 'Low',
    dueDate: 'Mar 25, 2026',
    progress: 80,
  },
  {
    id: '7',
    name: 'Set up CI/CD pipeline',
    project: 'CI/CD Pipeline',
    status: 'Done',
    priority: 'Low',
    dueDate: 'Mar 08, 2026',
    progress: 100,
  },
  {
    id: '8',
    name: 'Design notification system',
    project: 'Mobile App v2.0',
    status: 'To Do',
    priority: 'Medium',
    dueDate: 'Apr 01, 2026',
    progress: 0,
  },
]

export function TasksTable() {
  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            className="pl-9 h-8 bg-background text-sm"
          />
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Columns3 className="w-4 h-4" />
          Columns
        </Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[300px]">Task Name</TableHead>
            <TableHead className="w-[160px]">Project</TableHead>
            <TableHead className="w-[110px]">Status</TableHead>
            <TableHead className="w-[100px]">Priority</TableHead>
            <TableHead className="w-[130px]">Due Date</TableHead>
            <TableHead>Progress</TableHead>
            <TableHead className="w-[60px]" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {TASKS.map((task) => (
            <TableRow key={task.id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <Checkbox className="shrink-0" />
                  <span className="font-medium text-foreground text-sm">
                    {task.name}
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-muted-foreground text-sm">
                {task.project}
              </TableCell>
              <TableCell>
                <Badge className={cn('text-xs', STATUS_STYLES[task.status])}>
                  {task.status}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  className={cn('text-xs', PRIORITY_STYLES[task.priority])}
                >
                  {task.priority}
                </Badge>
              </TableCell>
              <TableCell
                className={cn(
                  'text-sm',
                  task.overdue
                    ? 'text-destructive font-medium'
                    : 'text-muted-foreground',
                )}
              >
                {task.dueDate}
              </TableCell>
              <TableCell>
                <Progress value={task.progress} className="h-2" />
              </TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between px-4 py-3 border-t border-border">
        <p className="text-sm text-muted-foreground">Showing 8 of 48 tasks</p>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          {[1, 2, 3].map((page) => (
            <Button
              key={page}
              variant={page === 1 ? 'default' : 'outline'}
              size="sm"
              className="w-8 h-8 p-0"
            >
              {page}
            </Button>
          ))}
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
