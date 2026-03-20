import { createFileRoute } from '@tanstack/react-router'
import { AppLayout } from '#/components/layout/AppLayout'

export const Route = createFileRoute('/fleet')({ component: Fleet })

function Fleet() {
  return <AppLayout>{null}</AppLayout>
}
