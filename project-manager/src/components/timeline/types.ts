export type ViewMode = 'month' | 'quarter' | 'year'

export interface Project {
  id: string
  name: string
  /** Tailwind bg-* class, e.g. "bg-chart-1" or "bg-primary" */
  colorClass: string
  /** Tailwind text-* class for label text rendered on top of the bar */
  labelClass: string
  progressLabel: string
  barLeft: number
  barWidth: number
}

export interface MilestoneItem {
  id: string
  name: string
  project: string
  date: string
  isHighlighted: boolean
}

export interface DeadlineItem {
  id: string
  name: string
  project: string
  date: string
  badgeVariant: 'default' | 'secondary' | 'outline'
}
