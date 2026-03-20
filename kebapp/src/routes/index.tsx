import { createFileRoute } from '@tanstack/react-router'
import { Sidebar } from '#/components/Sidebar'
import { DashboardHeader } from '#/components/DashboardHeader'
import { StatsBar } from '#/components/StatsBar'
import { MenuGrid } from '#/components/MenuGrid'
import { OrderCreation } from '#/components/OrderCreation'
import { LoyaltyBadges } from '#/components/LoyaltyBadges'
import { QuickSettings } from '#/components/QuickSettings'
import { AiChat } from '#/components/AiChat'
import { RecentOrders } from '#/components/RecentOrders'
import { MobileTabBar } from '#/components/MobileTabBar'

export const Route = createFileRoute('/')({ component: Dashboard })

function Dashboard() {
  return (
    <>
      {/* Desktop Layout */}
      <div className="hidden h-screen overflow-hidden md:flex">
        <Sidebar />
        <main
          className="flex flex-1 flex-col overflow-y-auto"
          style={{ backgroundColor: 'var(--background)' }}
        >
          {/* Top Section */}
          <div className="flex flex-col gap-8 px-10 py-8">
            <DashboardHeader />
            <StatsBar />
            <MenuGrid />
            <OrderCreation />
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col gap-8 px-10 pb-10">
            <div className="flex gap-6">
              {/* Left Column */}
              <div className="flex flex-1 flex-col gap-6">
                <LoyaltyBadges />
                <QuickSettings />
              </div>

              {/* Right Column */}
              <div className="flex flex-col gap-6" style={{ width: '420px', minWidth: '420px' }}>
                <AiChat />
                <RecentOrders />
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Layout */}
      <div
        className="flex h-screen flex-col md:hidden"
        style={{ backgroundColor: '#0a0a0a', overflow: 'hidden' }}
      >
        <div className="flex-1 overflow-y-auto">
          <div className="flex flex-col gap-6 px-5 pb-4 pt-2">
            <DashboardHeader />
            <StatsBar />
            <MenuGrid />
            <OrderCreation />
          </div>
        </div>
        <MobileTabBar />
      </div>
    </>
  )
}
