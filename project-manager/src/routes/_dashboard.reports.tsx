import { createFileRoute } from '@tanstack/react-router'
import { BarChart2 } from 'lucide-react'

export const Route = createFileRoute('/_dashboard/reports')({
  component: ReportsPage,
})

function ReportsPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-center p-10">
      <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center">
        <BarChart2 className="w-6 h-6 text-yellow-400" />
      </div>
      <div>
        <h1 className="text-xl font-semibold text-foreground">Reports</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Analyze performance and generate insights.
        </p>
      </div>
      <span className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground border border-border">
        Coming soon
      </span>
    </div>
  )
}
