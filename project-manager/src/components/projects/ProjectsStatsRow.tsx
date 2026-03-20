import { Card, CardContent } from '#/components/ui/card'
import { Badge } from '#/components/ui/badge'
import { cn } from '#/lib/utils'
import type { ProjectStat } from './types'

const BADGE_STYLES: Record<ProjectStat['variant'], string> = {
  positive: 'bg-green-500/15 text-green-400 border-0 hover:bg-green-500/15',
  danger: 'bg-red-500/15 text-red-400 border-0 hover:bg-red-500/15',
  neutral: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
}

function StatCard({ label, value, change, variant }: ProjectStat) {
  return (
    <Card>
      <CardContent className="pt-5">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-3xl font-bold text-foreground mt-1 leading-tight">
          {value}
        </p>
        <Badge className={cn('mt-2 text-xs', BADGE_STYLES[variant])}>
          {change}
        </Badge>
      </CardContent>
    </Card>
  )
}

const STATS: ProjectStat[] = [
  {
    label: 'Total Projects',
    value: '24',
    change: '+3 this month',
    variant: 'positive',
  },
  {
    label: 'In Progress',
    value: '8',
    change: '67% on track',
    variant: 'neutral',
  },
  {
    label: 'Completed',
    value: '14',
    change: '+5 this quarter',
    variant: 'positive',
  },
  {
    label: 'Overdue',
    value: '2',
    change: 'Needs attention',
    variant: 'danger',
  },
]

export function ProjectsStatsRow() {
  return (
    <div className="grid grid-cols-4 gap-4">
      {STATS.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  )
}
