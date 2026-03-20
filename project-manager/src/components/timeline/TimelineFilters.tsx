import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/utils'
import type { ViewMode } from './types'

const VIEW_MODES: { label: string; value: ViewMode }[] = [
  { label: 'Month', value: 'month' },
  { label: 'Quarter', value: 'quarter' },
  { label: 'Year', value: 'year' },
]

interface TimelineFiltersProps {
  viewMode: ViewMode
  onViewModeChange: (mode: ViewMode) => void
  dateLabel: string
  onPrev?: () => void
  onNext?: () => void
}

export function TimelineFilters({
  viewMode,
  onViewModeChange,
  dateLabel,
  onPrev,
  onNext,
}: TimelineFiltersProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
        {VIEW_MODES.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => onViewModeChange(value)}
            className={cn(
              'px-3 py-1.5 text-sm font-medium rounded-md transition-colors',
              viewMode === value
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={onPrev}
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <span className="text-sm font-medium text-foreground w-28 text-center">
          {dateLabel}
        </span>
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={onNext}
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
