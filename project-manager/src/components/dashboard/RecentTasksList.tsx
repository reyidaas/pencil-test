import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { Badge } from '#/components/ui/badge'
import { cn } from '#/lib/utils'
import type { Task, Priority } from './types'

const PRIORITY_STYLES: Record<Priority, string> = {
  CRITICAL: 'bg-red-500/15 text-red-400 border-red-500/25 hover:bg-red-500/15',
  HIGH: 'bg-orange-500/15 text-orange-400 border-orange-500/25 hover:bg-orange-500/15',
  MEDIUM:
    'bg-yellow-500/15 text-yellow-400 border-yellow-500/25 hover:bg-yellow-500/15',
  LOW: 'bg-muted text-muted-foreground border-border hover:bg-muted',
}

function TaskRow({ name, project, priority }: Task) {
  return (
    <div className="flex items-center justify-between px-6 py-2.5">
      <div className="flex items-center gap-2.5">
        <div className="w-4 h-4 rounded border border-border flex-shrink-0" />
        <div>
          <p className="text-[13px] font-medium text-card-foreground">{name}</p>
          <p className="text-[11px] text-muted-foreground">{project}</p>
        </div>
      </div>
      <Badge
        className={cn('text-[10px] font-semibold', PRIORITY_STYLES[priority])}
      >
        {priority}
      </Badge>
    </div>
  )
}

export function RecentTasksList({
  tasks,
  pendingCount,
}: {
  tasks: Task[]
  pendingCount: number
}) {
  return (
    <Card className="w-[440px] flex-shrink-0 flex flex-col overflow-hidden">
      <CardHeader className="flex-row items-center justify-between border-b border-border pb-4">
        <CardTitle className="text-base">Recent Tasks</CardTitle>
        <Badge variant="outline">{pendingCount} pending</Badge>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto divide-y divide-border p-0">
        {tasks.map((task) => (
          <TaskRow key={task.name} {...task} />
        ))}
      </CardContent>
    </Card>
  )
}
