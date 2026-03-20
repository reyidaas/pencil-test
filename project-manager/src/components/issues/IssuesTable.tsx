import { Search, Columns3, MoreHorizontal } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import { Input } from '#/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '#/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '#/components/ui/select'
import { cn } from '#/lib/utils'
import type { Issue, IssueType, IssueStatus, IssuePriority } from './types'

const TYPE_STYLES: Record<IssueType, string> = {
  Bug: 'bg-destructive/15 text-destructive border-0 hover:bg-destructive/15',
  Feature: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
  Improvement: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
}

const STATUS_STYLES: Record<IssueStatus, string> = {
  Open: 'bg-primary/20 text-primary border-0 hover:bg-primary/20',
  'In Progress': 'bg-primary/20 text-primary border-0 hover:bg-primary/20',
  Closed: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
}

const PRIORITY_STYLES: Record<IssuePriority, string> = {
  Critical: 'bg-transparent text-foreground border-border hover:bg-transparent',
  High: 'bg-transparent text-foreground border-border hover:bg-transparent',
  Medium: 'bg-transparent text-foreground border-border hover:bg-transparent',
  Low: 'bg-transparent text-foreground border-border hover:bg-transparent',
}

const ISSUES: Issue[] = [
  {
    id: '1',
    issueKey: 'ISS-142',
    title: 'Login page crashes on Safari',
    type: 'Bug',
    status: 'Open',
    priority: 'Critical',
    assignee: 'Sarah M.',
    assigneeInitials: 'SM',
    createdAt: 'Mar 02, 2026',
  },
  {
    id: '2',
    issueKey: 'ISS-141',
    title: 'Dashboard chart not loading',
    type: 'Bug',
    status: 'In Progress',
    priority: 'High',
    assignee: 'James D.',
    assigneeInitials: 'JD',
    createdAt: 'Mar 01, 2026',
  },
  {
    id: '3',
    issueKey: 'ISS-140',
    title: 'Add dark mode support',
    type: 'Feature',
    status: 'Open',
    priority: 'Medium',
    assignee: 'Lisa K.',
    assigneeInitials: 'LK',
    createdAt: 'Feb 28, 2026',
  },
  {
    id: '4',
    issueKey: 'ISS-139',
    title: 'File upload timeout error',
    type: 'Bug',
    status: 'In Progress',
    priority: 'High',
    assignee: 'Ryan B.',
    assigneeInitials: 'RB',
    createdAt: 'Feb 25, 2026',
  },
  {
    id: '5',
    issueKey: 'ISS-138',
    title: 'Implement SSO integration',
    type: 'Feature',
    status: 'Open',
    priority: 'Critical',
    assignee: 'Sarah M.',
    assigneeInitials: 'SM',
    createdAt: 'Feb 22, 2026',
  },
  {
    id: '6',
    issueKey: 'ISS-137',
    title: 'Improve search performance',
    type: 'Improvement',
    status: 'Closed',
    priority: 'Medium',
    assignee: 'Mike P.',
    assigneeInitials: 'MP',
    createdAt: 'Feb 18, 2026',
  },
  {
    id: '7',
    issueKey: 'ISS-136',
    title: 'Mobile responsive breakpoints',
    type: 'Bug',
    status: 'Open',
    priority: 'Low',
    assignee: 'Amy T.',
    assigneeInitials: 'AT',
    createdAt: 'Feb 15, 2026',
  },
  {
    id: '8',
    issueKey: 'ISS-135',
    title: 'API rate limiting configuration',
    type: 'Feature',
    status: 'Closed',
    priority: 'Medium',
    assignee: 'James D.',
    assigneeInitials: 'JD',
    createdAt: 'Feb 10, 2026',
  },
]

export function IssuesTable() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-end">
        <Select defaultValue="website-redesign">
          <SelectTrigger className="w-60 bg-card">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="website-redesign">Website Redesign</SelectItem>
            <SelectItem value="api-integration">API Integration</SelectItem>
            <SelectItem value="mobile-app">Mobile App v2.0</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div className="relative w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search issues..."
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
              <TableHead className="w-[300px]">Issue</TableHead>
              <TableHead className="w-[100px]">Type</TableHead>
              <TableHead className="w-[120px]">Status</TableHead>
              <TableHead className="w-[100px]">Priority</TableHead>
              <TableHead className="w-[160px]">Assignee</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="w-[60px]" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {ISSUES.map((issue) => (
              <TableRow key={issue.id}>
                <TableCell>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium text-foreground text-sm">
                      {issue.title}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {issue.issueKey}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={cn('text-xs', TYPE_STYLES[issue.type])}>
                    {issue.type}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={cn('text-xs', STATUS_STYLES[issue.status])}>
                    {issue.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn('text-xs', PRIORITY_STYLES[issue.priority])}
                  >
                    {issue.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-[10px] font-medium text-muted-foreground shrink-0">
                      {issue.assigneeInitials}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {issue.assignee}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {issue.createdAt}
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
            Showing 8 of 34 issues
          </p>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            {[1, 2, 3, 4, 5].map((page) => (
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
    </div>
  )
}
