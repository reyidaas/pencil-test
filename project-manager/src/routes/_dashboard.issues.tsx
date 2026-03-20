import { createFileRoute } from '@tanstack/react-router'
import { IssuesHeader } from '#/components/issues/IssuesHeader'
import { IssuesStatsRow } from '#/components/issues/IssuesStatsRow'
import { IssuesTable } from '#/components/issues/IssuesTable'

export const Route = createFileRoute('/_dashboard/issues')({
  component: IssuesPage,
})

function IssuesPage() {
  return (
    <div className="flex flex-col gap-7 p-10">
      <IssuesHeader />
      <IssuesStatsRow />
      <IssuesTable />
    </div>
  )
}
