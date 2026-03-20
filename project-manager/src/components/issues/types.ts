export type IssueType = 'Bug' | 'Feature' | 'Improvement'
export type IssueStatus = 'Open' | 'In Progress' | 'Closed'
export type IssuePriority = 'Critical' | 'High' | 'Medium' | 'Low'

export interface Issue {
  id: string
  issueKey: string
  title: string
  type: IssueType
  status: IssueStatus
  priority: IssuePriority
  assignee: string
  assigneeInitials: string
  createdAt: string
}
