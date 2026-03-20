import { Filter, Plus } from 'lucide-react'
import { Button } from '#/components/ui/button'

export function TasksHeader() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold leading-tight text-foreground">
          My Tasks
        </h1>
        <p className="text-sm text-muted-foreground">
          Track and manage your assigned tasks across all projects.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          New Task
        </Button>
      </div>
    </div>
  )
}
