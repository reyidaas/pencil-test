import { Card, CardContent, CardHeader } from '#/components/ui/card'

const STATS = [
  { label: 'Total Tasks', value: 48 },
  { label: 'To Do', value: 18 },
  { label: 'In Progress', value: 16 },
  { label: 'Completed', value: 14 },
]

export function TasksStatsRow() {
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
            <p className="text-3xl font-semibold text-card-foreground">
              {stat.value}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
