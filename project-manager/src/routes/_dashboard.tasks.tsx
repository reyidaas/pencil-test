import { createFileRoute } from '@tanstack/react-router'
import { TasksHeader } from '#/components/tasks/TasksHeader'
import { TasksStatsRow } from '#/components/tasks/TasksStatsRow'
import { TasksTable } from '#/components/tasks/TasksTable'

export const Route = createFileRoute('/_dashboard/tasks')({
  component: TasksPage,
})

function TasksPage() {
  return (
    <div className="flex flex-col gap-7 p-10">
      <TasksHeader />
      <TasksStatsRow />
      <TasksTable />
    </div>
  )
}
