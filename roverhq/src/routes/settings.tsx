import { createFileRoute } from '@tanstack/react-router'
import { AppLayout } from '#/components/layout/AppLayout'

export const Route = createFileRoute('/settings')({ component: Settings })

function Settings() {
  return <AppLayout>{null}</AppLayout>
}
