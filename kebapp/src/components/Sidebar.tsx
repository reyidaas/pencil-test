import {
  Menu,
  Flame,
  ShoppingCart,
  User,
  Settings,
  Award,
  MessageCircle,
  Beef,
} from 'lucide-react'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/utils'

interface NavItem {
  icon: React.ReactNode
  label: string
  active?: boolean
}

interface NavSection {
  title: string
  items: NavItem[]
}

const sections: NavSection[] = [
  {
    title: 'MAIN',
    items: [
      { icon: <Menu size={16} />, label: 'MENU', active: true },
      { icon: <Flame size={16} />, label: 'MOST POPULAR' },
      { icon: <ShoppingCart size={16} />, label: 'NEW ORDER' },
    ],
  },
  {
    title: 'ACCOUNT',
    items: [
      { icon: <User size={16} />, label: 'MY ACCOUNT' },
      { icon: <Settings size={16} />, label: 'SETTINGS' },
      { icon: <Award size={16} />, label: 'LOYALTY BADGES' },
    ],
  },
  {
    title: 'SUPPORT',
    items: [{ icon: <MessageCircle size={16} />, label: 'AI CHAT' }],
  },
]

export function Sidebar() {
  return (
    <aside
      className="flex h-full flex-col"
      style={{
        width: 'var(--sidebar-width)',
        minWidth: 'var(--sidebar-width)',
        backgroundColor: '#0a0a0f',
        borderRight: '1px solid var(--border)',
      }}
    >
      {/* Logo */}
      <div className="px-4 py-5" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center gap-2">
          <Beef size={18} style={{ color: 'var(--primary)' }} />
          <span
            className="text-sm font-semibold tracking-widest"
            style={{ color: 'var(--foreground)', letterSpacing: '1px' }}
          >
            KEBAP_HQ
          </span>
        </div>
        <div
          className="mt-1 text-xs font-medium"
          style={{ color: 'var(--muted-foreground)', letterSpacing: '0.5px' }}
        >
          // TERMINAL
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        {sections.map((section) => (
          <div key={section.title} className="mb-2">
            <div
              className="px-4 py-2 text-xs font-bold tracking-widest"
              style={{ color: 'var(--muted-foreground)', letterSpacing: '0.5px', fontSize: '11px' }}
            >
              {section.title}
            </div>
            {section.items.map((item) => (
              <Button
                key={item.label}
                variant="ghost"
                className={cn(
                  'w-full justify-start gap-3 rounded-none px-4 py-2.5 text-left text-xs font-medium tracking-widest transition-colors',
                  item.active
                    ? 'text-foreground font-semibold'
                    : 'text-muted-foreground hover:text-foreground hover:bg-transparent',
                )}
                style={{
                  fontSize: '13px',
                  letterSpacing: '0.5px',
                  backgroundColor: item.active ? 'rgba(124, 58, 237, 0.12)' : 'transparent',
                  borderLeft: item.active ? '2px solid var(--primary)' : '2px solid transparent',
                }}
              >
                <span style={{ color: item.active ? 'var(--primary)' : 'var(--muted-foreground)' }}>
                  {item.icon}
                </span>
                {item.label}
              </Button>
            ))}
          </div>
        ))}
      </nav>

      {/* User info */}
      <div className="px-4 py-4" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="flex items-center gap-3">
          <div
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-sm text-xs font-bold"
            style={{ backgroundColor: 'var(--primary)', color: '#fff' }}
          >
            AK
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-semibold" style={{ color: 'var(--foreground)' }}>
              Alex K.
            </div>
            <div
              className="truncate text-xs"
              style={{ color: 'var(--muted-foreground)', fontSize: '11px' }}
            >
              alex@kebaphq.com
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
