import { Link, useLocation } from '@tanstack/react-router'
import {
  LayoutDashboard,
  Folder,
  SquareCheckBig,
  CircleAlert,
  Calendar,
  Users,
  BarChart2,
  Settings,
  Hexagon,
} from 'lucide-react'
import { cn } from '#/lib/utils'

const MAIN_NAV = [
  { label: 'Dashboard', icon: LayoutDashboard, to: '/' },
  { label: 'Projects', icon: Folder, to: '/projects' },
  { label: 'My Tasks', icon: SquareCheckBig, to: '/tasks' },
  { label: 'Issues', icon: CircleAlert, to: '/issues' },
  { label: 'Timeline', icon: Calendar, to: '/timeline' },
] as const

const WORKSPACE_NAV = [
  { label: 'Team', icon: Users, to: '/team' },
  { label: 'Reports', icon: BarChart2, to: '/reports' },
  { label: 'Settings', icon: Settings, to: '/settings' },
] as const

type NavItem = {
  label: string
  icon: React.ComponentType<{ className?: string }>
  to: string
}

export function AppSidebar() {
  const { pathname } = useLocation()

  return (
    <aside className="w-64 h-full bg-card border-r border-border flex flex-col flex-shrink-0">
      <div className="flex items-center gap-2.5 px-4 py-5 border-b border-border">
        <Hexagon className="w-5 h-5 text-primary fill-primary/20 flex-shrink-0" />
        <span className="font-semibold text-foreground text-sm">
          ProjectHub
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-5">
        <NavSection
          title="MAIN"
          items={MAIN_NAV as unknown as NavItem[]}
          pathname={pathname}
        />
        <NavSection
          title="WORKSPACE"
          items={WORKSPACE_NAV as unknown as NavItem[]}
          pathname={pathname}
        />
      </nav>

      <div className="flex items-center gap-3 px-4 py-4 border-t border-border">
        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold text-foreground flex-shrink-0">
          AM
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">
            Alex Morgan
          </p>
          <p className="text-xs text-muted-foreground truncate">
            alex@projecthub.io
          </p>
        </div>
      </div>
    </aside>
  )
}

function NavSection({
  title,
  items,
  pathname,
}: {
  title: string
  items: NavItem[]
  pathname: string
}) {
  return (
    <div>
      <p className="px-3 mb-1.5 text-[10px] font-semibold text-muted-foreground tracking-widest uppercase">
        {title}
      </p>
      <ul className="space-y-0.5">
        {items.map(({ label, icon: Icon, to }) => {
          const isActive =
            to === '/' ? pathname === '/' : pathname.startsWith(to)
          return (
            <li key={to}>
              <Link
                to={to}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                  isActive
                    ? 'bg-accent text-accent-foreground font-medium'
                    : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground',
                )}
              >
                <Icon
                  className={cn(
                    'w-4 h-4 flex-shrink-0',
                    isActive && 'text-primary',
                  )}
                />
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
