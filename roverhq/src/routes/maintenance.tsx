import { createFileRoute } from '@tanstack/react-router'
import { AppLayout } from '#/components/layout/AppLayout'

export const Route = createFileRoute('/maintenance')({ component: Maintenance })

function Maintenance() {
  return <AppLayout>{null}</AppLayout>
}
