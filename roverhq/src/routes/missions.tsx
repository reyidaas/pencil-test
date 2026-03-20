import { createFileRoute } from '@tanstack/react-router'
import { AppLayout } from '#/components/layout/AppLayout'

export const Route = createFileRoute('/missions')({ component: Missions })

function Missions() {
  return <AppLayout>{null}</AppLayout>
}
