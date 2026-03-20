import { createFileRoute } from '@tanstack/react-router'
import { AppLayout } from '#/components/layout/AppLayout'

export const Route = createFileRoute('/rentals')({ component: Rentals })

function Rentals() {
  return <AppLayout>{null}</AppLayout>
}
