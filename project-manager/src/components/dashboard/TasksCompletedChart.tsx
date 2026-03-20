import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '#/components/ui/card'
import type { BarDataPoint } from './types'

export function TasksCompletedChart({ data }: { data: BarDataPoint[] }) {
  const max = Math.max(...data.map((d) => d.value))

  return (
    <Card className="flex flex-col overflow-hidden">
      <CardHeader className="border-b border-border pb-4">
        <CardTitle className="text-base">Tasks Completed</CardTitle>
        <CardDescription>
          Weekly task completion over the last 8 weeks
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex items-end gap-2 pb-4 pt-2">
        {data.map(({ week, value }) => (
          <div
            key={week}
            className="flex-1 flex flex-col items-center justify-end gap-1.5 h-full"
          >
            <div
              className="w-full bg-yellow-400 rounded-t-sm"
              style={{ height: `${(value / max) * 100}%` }}
            />
            <span className="text-[10px] text-muted-foreground">{week}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
