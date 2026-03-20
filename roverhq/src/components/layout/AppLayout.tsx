import { Link } from '@tanstack/react-router'
import {
  LayoutDashboard,
  Settings,
  Wrench,
  Compass,
  ReceiptText,
  Cpu,
} from 'lucide-react'
import { Button } from '#/components/ui/button'

const navItems = [
  {
    section: 'Management',
    items: [
      { icon: LayoutDashboard, label: 'Dashboard', to: '/' as const },
      { icon: Cpu, label: 'Fleet', to: '/fleet' as const },
      { icon: ReceiptText, label: 'Rentals', to: '/rentals' as const },
      { icon: Compass, label: 'Missions', to: '/missions' as const },
    ],
  },
  {
    section: 'System',
    items: [
      { icon: Wrench, label: 'Maintenance', to: '/maintenance' as const },
      { icon: Settings, label: 'Settings', to: '/settings' as const },
    ],
  },
]

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#111111] text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-60 flex flex-col flex-shrink-0 border-r border-white/8">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-white/8">
          <span className="font-mono font-semibold text-sm tracking-[0.2em] text-white">
            ROVER HQ
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          {navItems.map(({ section, items }) => (
            <div key={section}>
              <p className="px-3 mb-1.5 text-[11px] font-semibold tracking-wider text-white/40 uppercase">
                {section}
              </p>
              <div className="space-y-0.5">
                {items.map(({ icon: Icon, label, to }) => (
                  <Link key={label} to={to} className="block">
                    {({ isActive }) => (
                      <Button
                        variant="ghost"
                        className={`w-full justify-start gap-3 text-sm font-normal ${
                          isActive
                            ? 'bg-white/10 text-white font-medium hover:bg-white/10'
                            : 'text-[#B8B9B6] hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <Icon size={15} />
                        {label}
                      </Button>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* User */}
        <div className="px-4 py-4 border-t border-white/8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center text-xs font-semibold text-white flex-shrink-0">
              CV
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">Commander Voss</p>
              <p className="text-xs text-[#B8B9B6] truncate">voss@roverhq.io</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
