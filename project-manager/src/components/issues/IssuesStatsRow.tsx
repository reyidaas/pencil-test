import { Card, CardContent, CardHeader } from '#/components/ui/card'

const STATS = [
  { label: 'Open Issues', value: 34, sub: '8 critical' },
  { label: 'In Progress', value: 12, sub: '+3 this week' },
  { label: 'Closed', value: 156, sub: '+24 this month' },
  { label: 'Critical', value: 8, sub: '3 unassigned' },
]

export function IssuesStatsRow() {
  return (
    <div className="flex gap-4">
      {STATS.map((stat) => (
        <Card key={stat.label} className="flex-1">
          <CardHeader className="pb-1 pt-4 px-5">
            <p className="text-sm font-medium text-muted-foreground">
              {stat.label}
            </p>
          </CardHeader>
          <CardContent className="px-5 pb-4">
            <p className="text-[28px] font-bold leading-none text-card-foreground">
              {stat.value}
            </p>
            <p className="text-xs text-muted-foreground mt-1">{stat.sub}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
