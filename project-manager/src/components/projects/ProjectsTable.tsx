import { Search, Columns3, MoreHorizontal } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import { Input } from '#/components/ui/input'
import { Progress } from '#/components/ui/progress'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/components/ui/table'
import { cn } from '#/lib/utils'
import type { Project, ProjectPriority, ProjectStatus } from './types'

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Active: 'bg-primary/20 text-primary border-0 hover:bg-primary/20',
  Review: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
  Planning: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
  'On Hold': 'bg-muted text-muted-foreground border-0 hover:bg-muted',
}

const PRIORITY_STYLES: Record<ProjectPriority, string> = {
  Urgent: 'bg-destructive/15 text-destructive border-0 hover:bg-destructive/15',
  High: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
  Medium: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
  Low: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
}

const PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Website Redesign',
    status: 'Active',
    priority: 'High',
    progress: 75,
    team: 6,
    dueDate: 'Mar 15, 2026',
  },
  {
    id: '2',
    name: 'Mobile App v2.0',
    status: 'Active',
    priority: 'Medium',
    progress: 50,
    team: 4,
    dueDate: 'Apr 02, 2026',
  },
  {
    id: '3',
    name: 'API Integration',
    status: 'Review',
    priority: 'High',
    progress: 90,
    team: 3,
    dueDate: 'Mar 28, 2026',
  },
  {
    id: '4',
    name: 'Data Migration',
    status: 'Active',
    priority: 'Urgent',
    progress: 40,
    team: 5,
    dueDate: 'Mar 10, 2026',
    overdue: true,
  },
  {
    id: '5',
    name: 'Security Audit',
    status: 'Planning',
    priority: 'Medium',
    progress: 10,
    team: 2,
    dueDate: 'May 01, 2026',
  },
  {
    id: '6',
    name: 'Analytics Dashboard',
    status: 'Active',
    priority: 'Low',
    progress: 60,
    team: 3,
    dueDate: 'Apr 20, 2026',
  },
  {
    id: '7',
    name: 'Payment Gateway',
    status: 'On Hold',
    priority: 'High',
    progress: 25,
    team: 4,
    dueDate: 'Jun 15, 2026',
  },
  {
    id: '8',
    name: 'CI/CD Pipeline',
    status: 'Active',
    priority: 'Low',
    progress: 80,
    team: 2,
    dueDate: 'Apr 30, 2026',
  },
]

export function ProjectsTable() {
  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search projects..."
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
            <TableHead className="w-[220px]">Project Name</TableHead>
            <TableHead className="w-[100px]">Status</TableHead>
            <TableHead className="w-[100px]">Priority</TableHead>
            <TableHead>Progress</TableHead>
            <TableHead className="w-[120px]">Team</TableHead>
            <TableHead className="w-[120px]">Due Date</TableHead>
            <TableHead className="w-[60px]" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {PROJECTS.map((project) => (
            <TableRow key={project.id}>
              <TableCell className="font-medium text-foreground">
                {project.name}
              </TableCell>
              <TableCell>
                <Badge className={cn('text-xs', STATUS_STYLES[project.status])}>
                  {project.status}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  className={cn('text-xs', PRIORITY_STYLES[project.priority])}
                >
                  {project.priority}
                </Badge>
              </TableCell>
              <TableCell>
                <Progress value={project.progress} className="h-2" />
              </TableCell>
              <TableCell className="text-muted-foreground text-sm">
                {project.team} members
              </TableCell>
              <TableCell
                className={cn(
                  'text-sm',
                  project.overdue
                    ? 'text-destructive font-medium'
                    : 'text-muted-foreground',
                )}
              >
                {project.dueDate}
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
        <p className="text-sm text-muted-foreground">
          Showing 8 of 24 projects
        </p>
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
