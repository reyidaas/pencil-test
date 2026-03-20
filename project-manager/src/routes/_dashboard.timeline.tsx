import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { DeadlinesCard } from '#/components/timeline/DeadlinesCard'
import { GanttChart } from '#/components/timeline/GanttChart'
import { MilestonesCard } from '#/components/timeline/MilestonesCard'
import { TimelineFilters } from '#/components/timeline/TimelineFilters'
import { TimelineHeader } from '#/components/timeline/TimelineHeader'
import type { ViewMode } from '#/components/timeline/types'

export const Route = createFileRoute('/_dashboard/timeline')({
  component: TimelinePage,
})

function TimelinePage() {
  const [viewMode, setViewMode] = useState<ViewMode>('month')

  return (
    <div className="flex flex-col gap-7 p-10 h-full overflow-auto">
      <TimelineHeader />
      <TimelineFilters
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        dateLabel="March 2026"
      />
      <GanttChart />
      <div className="flex gap-6">
        <MilestonesCard />
        <DeadlinesCard />
      </div>
    </div>
  )
}
