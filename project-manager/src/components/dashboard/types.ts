export type StatVariant = 'positive' | 'danger' | 'neutral'

export type Stat = {
  label: string
  value: string
  change: string
  variant: StatVariant
}

export type BarDataPoint = {
  week: string
  value: number
}

export type Project = {
  name: string
  meta: string
  progress: number
}

export type Priority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'

export type Task = {
  name: string
  project: string
  priority: Priority
}
