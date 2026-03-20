import { Download, Plus } from 'lucide-react'
import { Button } from '#/components/ui/button'

export function IssuesHeader() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold leading-tight text-foreground">
          Issues
        </h1>
        <p className="text-sm text-muted-foreground">
          Track and manage bugs, feature requests, and improvements.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="w-4 h-4" />
          Export
        </Button>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          New Issue
        </Button>
      </div>
    </div>
  )
}
