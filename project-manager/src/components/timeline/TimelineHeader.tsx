import { Plus } from 'lucide-react'
import { Button } from '#/components/ui/button'

export function TimelineHeader() {
  return (
    <div className="flex items-start justify-between">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold text-foreground leading-tight">
          Timeline
        </h1>
        <p className="text-sm text-muted-foreground">
          Track project schedules and milestones across all active projects.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm">
          Today
        </Button>
        <Button size="sm">
          <Plus className="w-4 h-4" />
          Add Milestone
        </Button>
      </div>
    </div>
  )
}
