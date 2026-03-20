import { createFileRoute } from '@tanstack/react-router'
import { DashboardHeader } from '#/components/dashboard/DashboardHeader'
import { StatsRow } from '#/components/dashboard/StatsRow'
import { TasksCompletedChart } from '#/components/dashboard/TasksCompletedChart'
import { IssuesLineChart } from '#/components/dashboard/IssuesLineChart'
import { ActiveProjectsList } from '#/components/dashboard/ActiveProjectsList'
import { RecentTasksList } from '#/components/dashboard/RecentTasksList'
import type {
  Stat,
  BarDataPoint,
  Project,
  Task,
} from '#/components/dashboard/types'

export const Route = createFileRoute('/_dashboard/')({
  component: DashboardPage,
})

const STATS: Stat[] = [
  {
    label: 'Total Projects',
    value: '12',
    change: '+2 this month',
    variant: 'positive',
  },
  {
    label: 'Open Issues',
    value: '34',
    change: '8 critical',
    variant: 'danger',
  },
  {
    label: 'Tasks Completed',
    value: '87',
    change: '+14% this week',
    variant: 'positive',
  },
  {
    label: 'Team Members',
    value: '24',
    change: '3 online',
    variant: 'neutral',
  },
]

const BAR_DATA: BarDataPoint[] = [
  { week: 'W1', value: 90 },
  { week: 'W2', value: 130 },
  { week: 'W3', value: 80 },
  { week: 'W4', value: 160 },
  { week: 'W5', value: 110 },
  { week: 'W6', value: 180 },
  { week: 'W7', value: 150 },
  { week: 'W8', value: 200 },
]

const PROJECTS: Project[] = [
  {
    name: 'Website Redesign',
    meta: '8 tasks remaining · Due Mar 15',
    progress: 72,
  },
  {
    name: 'Mobile App v2.0',
    meta: '14 tasks remaining · Due Apr 2',
    progress: 45,
  },
  {
    name: 'API Integration',
    meta: '3 tasks remaining · Due Mar 20',
    progress: 90,
  },
  {
    name: 'Design System',
    meta: '11 tasks remaining · Due May 1',
    progress: 28,
  },
  {
    name: 'Analytics Dashboard',
    meta: '6 tasks remaining · Due Apr 15',
    progress: 58,
  },
]

const TASKS: Task[] = [
  {
    name: 'Update landing page copy',
    project: 'Website Redesign',
    priority: 'HIGH',
  },
  {
    name: 'Fix login auth bug',
    project: 'Mobile App v2.0',
    priority: 'CRITICAL',
  },
  {
    name: 'Write API documentation',
    project: 'API Integration',
    priority: 'MEDIUM',
  },
  {
    name: 'Review pull request #142',
    project: 'Design System',
    priority: 'LOW',
  },
  {
    name: 'Set up CI/CD pipeline',
    project: 'Analytics Dashboard',
    priority: 'MEDIUM',
  },
  {
    name: 'Create onboarding flow',
    project: 'Mobile App v2.0',
    priority: 'HIGH',
  },
]

function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 p-10 min-h-full">
      <DashboardHeader />
      <StatsRow stats={STATS} />
      <div className="grid grid-cols-2 gap-6 h-[320px]">
        <TasksCompletedChart data={BAR_DATA} />
        <IssuesLineChart />
      </div>
      <div className="flex gap-6 flex-1 min-h-[280px]">
        <ActiveProjectsList projects={PROJECTS} />
        <RecentTasksList tasks={TASKS} pendingCount={12} />
      </div>
    </div>
  )
}
