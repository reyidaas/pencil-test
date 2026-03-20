export type TaskStatus = 'In Progress' | 'To Do' | 'Review' | 'Done'
export type TaskPriority = 'Urgent' | 'High' | 'Medium' | 'Low'

export interface Task {
  id: string
  name: string
  project: string
  status: TaskStatus
  priority: TaskPriority
  dueDate: string
  progress: number
  overdue?: boolean
}
