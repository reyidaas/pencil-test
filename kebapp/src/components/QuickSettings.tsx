import { Settings, Bell, MapPin, CreditCard, Globe } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { Card, CardHeader, CardContent } from '#/components/ui/card'

const settingsRows = [
  { icon: <Bell size={14} />, label: 'NOTIFICATIONS', value: null, toggle: true },
  { icon: <MapPin size={14} />, label: 'DEFAULT_ADDRESS', value: 'ul. Marszalkowska 12', toggle: false },
  { icon: <CreditCard size={14} />, label: 'PAYMENT_METHOD', value: '**** 4582', toggle: false },
  { icon: <Globe size={14} />, label: 'LANGUAGE', value: 'EN_US', toggle: false },
]

export function QuickSettings() {
  return (
    <Card className="rounded-none shadow-none gap-0 py-0">
      <CardHeader className="border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings size={16} style={{ color: 'var(--muted-foreground)' }} />
            <span
              className="text-xs font-bold tracking-widest"
              style={{ color: 'var(--foreground)', fontSize: '11px', letterSpacing: '0.5px' }}
            >
              QUICK_SETTINGS // ACCOUNT
            </span>
          </div>
          <button className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
            ···
          </button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 p-6">
        {/* Profile */}
        <div
          className="flex items-center gap-3 px-4 py-3"
          style={{ backgroundColor: 'var(--secondary)', border: '1px solid var(--border)' }}
        >
          <div
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center text-xs font-bold"
            style={{ backgroundColor: 'var(--primary)', color: '#fff' }}
          >
            AK
          </div>
          <div className="min-w-0 flex-1">
            <div
              className="text-xs font-semibold tracking-widest"
              style={{ color: 'var(--foreground)', fontSize: '13px', letterSpacing: '0.5px' }}
            >
              ALEX_KOWALSKI
            </div>
            <div className="text-xs" style={{ color: 'var(--muted-foreground)', fontSize: '11px' }}>
              alex.k@email.com
            </div>
          </div>
          <Badge variant="secondary" className="rounded-none text-[10px] tracking-widest">
            PRO
          </Badge>
        </div>

        {/* Settings rows */}
        {settingsRows.map((row, i) => (
          <div
            key={row.label}
            className="flex items-center justify-between pb-3"
            style={{
              borderBottom: i < settingsRows.length - 1 ? '1px solid var(--border)' : 'none',
            }}
          >
            <div className="flex items-center gap-2">
              <span style={{ color: 'var(--muted-foreground)' }}>{row.icon}</span>
              <span
                className="text-xs font-medium tracking-widest"
                style={{ color: 'var(--foreground)', fontSize: '11px', letterSpacing: '0.5px' }}
              >
                {row.label}
              </span>
            </div>
            {row.toggle ? (
              <div
                className="flex h-5 w-9 cursor-pointer items-center px-0.5"
                style={{ backgroundColor: 'var(--primary)', borderRadius: '10px' }}
              >
                <div className="h-4 w-4 rounded-full bg-white" style={{ marginLeft: 'auto' }} />
              </div>
            ) : (
              <span className="text-xs" style={{ color: 'var(--muted-foreground)', fontSize: '11px' }}>
                {row.value}
              </span>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
