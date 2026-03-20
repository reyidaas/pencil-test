import { Plus } from 'lucide-react'
import { Button } from '#/components/ui/button'

export function DashboardHeader() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-semibold text-foreground leading-tight">
          Good morning, Alex
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Here's what's happening across your projects today.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button className="bg-yellow-400 text-black hover:bg-yellow-300">
          <Plus className="w-4 h-4" />
          New Project
        </Button>
        <Button variant="outline">
          <Plus className="w-4 h-4" />
          New Issue
        </Button>
      </div>
    </div>
  )
}
