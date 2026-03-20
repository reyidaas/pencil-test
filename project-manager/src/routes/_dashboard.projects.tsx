import { createFileRoute } from '@tanstack/react-router'
import { ProjectsHeader } from '#/components/projects/ProjectsHeader'
import { ProjectsStatsRow } from '#/components/projects/ProjectsStatsRow'
import { ProjectsTable } from '#/components/projects/ProjectsTable'

export const Route = createFileRoute('/_dashboard/projects')({
  component: ProjectsPage,
})

function ProjectsPage() {
  return (
    <div className="flex flex-col gap-7 p-10">
      <ProjectsHeader />
      <ProjectsStatsRow />
      <ProjectsTable />
    </div>
  )
}
