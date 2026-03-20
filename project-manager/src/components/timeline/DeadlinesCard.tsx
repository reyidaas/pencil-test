import { Badge } from '#/components/ui/badge'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { cn } from '#/lib/utils'
import type { DeadlineItem } from './types'

const DEADLINES: DeadlineItem[] = [
  {
    id: '1',
    name: 'Finalize homepage design',
    project: 'Website Redesign',
    date: 'Mar 9',
    badgeVariant: 'default',
  },
  {
    id: '2',
    name: 'Setup CI/CD pipeline',
    project: 'API Integration',
    date: 'Mar 12',
    badgeVariant: 'secondary',
  },
  {
    id: '3',
    name: 'Prototype review',
    project: 'Mobile App v2',
    date: 'Mar 18',
    badgeVariant: 'secondary',
  },
  {
    id: '4',
    name: 'Schema validation tests',
    project: 'Data Migration',
    date: 'Mar 21',
    badgeVariant: 'outline',
  },
]

export function DeadlinesCard() {
  return (
    <Card className="w-[420px] flex-shrink-0 gap-0 py-0 overflow-hidden">
      <CardHeader className="py-4">
        <CardTitle className="text-base">Upcoming Deadlines</CardTitle>
        <CardDescription>Tasks due within 2 weeks</CardDescription>
      </CardHeader>
      <div>
        {DEADLINES.map((deadline, index) => (
          <div
            key={deadline.id}
            className={cn(
              'flex items-center justify-between px-6 py-3',
              index < DEADLINES.length - 1 && 'border-b border-border',
            )}
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-foreground">
                {deadline.name}
              </span>
              <span className="text-[11px] text-muted-foreground">
                {deadline.project}
              </span>
            </div>
            <Badge
              variant={deadline.badgeVariant}
              className="text-[10px] flex-shrink-0"
            >
              {deadline.date}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}
