import { Flag } from 'lucide-react'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { cn } from '#/lib/utils'
import type { MilestoneItem } from './types'

const MILESTONES: MilestoneItem[] = [
  {
    id: '1',
    name: 'Beta Launch',
    project: 'Website Redesign',
    date: 'Mar 10',
    isHighlighted: true,
  },
  {
    id: '2',
    name: 'API v3 Release',
    project: 'API Integration',
    date: 'Mar 15',
    isHighlighted: true,
  },
  {
    id: '3',
    name: 'User Testing Complete',
    project: 'Mobile App v2',
    date: 'Mar 22',
    isHighlighted: false,
  },
  {
    id: '4',
    name: 'Phase 1 Sign-off',
    project: 'Data Migration',
    date: 'Mar 28',
    isHighlighted: false,
  },
]

export function MilestonesCard() {
  return (
    <Card className="flex-1 gap-0 py-0 overflow-hidden">
      <CardHeader className="py-4">
        <CardTitle className="text-base">Milestones</CardTitle>
        <CardDescription>Key project milestones this month</CardDescription>
      </CardHeader>
      <div>
        {MILESTONES.map((milestone, index) => (
          <div
            key={milestone.id}
            className={cn(
              'flex items-center justify-between px-6 py-3',
              index < MILESTONES.length - 1 && 'border-b border-border',
            )}
          >
            <div className="flex items-center gap-3">
              <Flag
                className={cn(
                  'w-4 h-4 flex-shrink-0',
                  milestone.isHighlighted
                    ? 'text-primary'
                    : 'text-muted-foreground',
                )}
              />
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium text-foreground">
                  {milestone.name}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {milestone.project}
                </span>
              </div>
            </div>
            <span className="text-xs text-muted-foreground flex-shrink-0">
              {milestone.date}
            </span>
          </div>
        ))}
      </div>
    </Card>
  )
}
