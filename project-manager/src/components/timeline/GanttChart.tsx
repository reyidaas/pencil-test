import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import { cn } from '#/lib/utils'
import type { Project } from './types'

// Colors map to Pencil Yellow-Dark palette via CSS variables:
// chart-1 = blue, chart-2 = green, primary = yellow,
// chart-4 = violet, chart-5 = red/orange
const PROJECTS: Project[] = [
  {
    id: '1',
    name: 'Website Redesign',
    colorClass: 'bg-chart-1',
    labelClass: 'text-white',
    progressLabel: 'Website Redesign · 75%',
    barLeft: 0,
    barWidth: 41,
  },
  {
    id: '2',
    name: 'Mobile App v2',
    colorClass: 'bg-chart-2',
    labelClass: 'text-white',
    progressLabel: 'Mobile App v2 · 40%',
    barLeft: 10,
    barWidth: 30,
  },
  {
    id: '3',
    name: 'API Integration',
    colorClass: 'bg-primary',
    labelClass: 'text-primary-foreground',
    progressLabel: 'API Integration · 90%',
    barLeft: 3,
    barWidth: 21,
  },
  {
    id: '4',
    name: 'Data Migration',
    colorClass: 'bg-chart-4',
    labelClass: 'text-white',
    progressLabel: 'Data Migration · 20%',
    barLeft: 20,
    barWidth: 18,
  },
  {
    id: '5',
    name: 'Security Audit',
    colorClass: 'bg-chart-5',
    labelClass: 'text-white',
    progressLabel: 'Security Audit · 10%',
    barLeft: 34,
    barWidth: 14,
  },
]

const WEEKS = [
  { label: 'Mar 1–7', isCurrentWeek: false },
  { label: 'Mar 8–14', isCurrentWeek: true },
  { label: 'Mar 15–21', isCurrentWeek: false },
  { label: 'Mar 22–28', isCurrentWeek: false },
]

export function GanttChart() {
  return (
    <Card className="gap-0 py-0 overflow-hidden">
      <CardHeader className="py-4">
        <CardTitle className="text-base">Project Schedule</CardTitle>
        <CardDescription>5 projects in progress this month</CardDescription>
      </CardHeader>

      <div className="flex h-9 border-t border-b border-border">
        <div className="w-[180px] flex-shrink-0 flex items-center px-6">
          <span className="text-xs font-medium text-muted-foreground">
            Project
          </span>
        </div>
        {WEEKS.map((week) => (
          <div
            key={week.label}
            className={cn(
              'flex-1 flex items-center justify-center border-l border-border',
              week.isCurrentWeek && 'bg-white/5',
            )}
          >
            <span
              className={cn(
                'text-[11px] font-medium',
                week.isCurrentWeek ? 'text-primary' : 'text-muted-foreground',
              )}
            >
              {week.label}
            </span>
          </div>
        ))}
      </div>

      {PROJECTS.map((project, index) => (
        <div
          key={project.id}
          className={cn(
            'flex h-[52px] items-center',
            index < PROJECTS.length - 1 && 'border-b border-border',
          )}
        >
          <div className="w-[180px] flex-shrink-0 flex items-center gap-2 px-4">
            <div
              className={cn(
                'w-2 h-2 rounded-full flex-shrink-0',
                project.colorClass,
              )}
            />
            <span className="text-sm font-medium text-foreground truncate">
              {project.name}
            </span>
          </div>
          <div className="flex-1 relative h-full border-l border-border overflow-hidden">
            <div
              className={cn(
                'absolute top-3 h-7 rounded flex items-center px-3',
                project.colorClass,
              )}
              style={{
                left: `${project.barLeft}%`,
                width: `${project.barWidth}%`,
              }}
            >
              <span
                className={cn(
                  'text-[11px] font-medium truncate leading-none',
                  project.labelClass,
                )}
              >
                {project.progressLabel}
              </span>
            </div>
          </div>
        </div>
      ))}
    </Card>
  )
}
