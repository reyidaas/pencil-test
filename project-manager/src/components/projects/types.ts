export type ProjectStatus = 'Active' | 'Review' | 'Planning' | 'On Hold'
export type ProjectPriority = 'Urgent' | 'High' | 'Medium' | 'Low'

export type Project = {
  id: string
  name: string
  status: ProjectStatus
  priority: ProjectPriority
  progress: number
  team: number
  dueDate: string
  overdue?: boolean
}

export type ProjectStat = {
  label: string
  value: string
  change: string
  variant: 'positive' | 'danger' | 'neutral'
}
