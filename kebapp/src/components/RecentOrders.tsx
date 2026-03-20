import { Archive } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { Card, CardHeader, CardContent } from '#/components/ui/card'

const recentOrders = [
  { name: 'ADANA_KEBAB x2', date: '// 2026-03-17', status: 'DELIVERED', variant: 'secondary' as const },
  { name: 'ISKENDER x1', date: '// 2026-03-15', status: 'DELIVERED', variant: 'secondary' as const },
  { name: 'DONER_WRAP x3', date: '// 2026-03-12', status: 'IN_PROGRESS', variant: 'default' as const },
]

export function RecentOrders() {
  return (
    <Card className="rounded-none shadow-none gap-0 py-0">
      <CardHeader className="border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Archive size={16} style={{ color: 'var(--muted-foreground)' }} />
            <span
              className="text-xs font-bold tracking-widest"
              style={{ color: 'var(--foreground)', fontSize: '11px', letterSpacing: '0.5px' }}
            >
              RECENT_ORDERS
            </span>
          </div>
          <button className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
            ···
          </button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col p-0">
        {recentOrders.map((order, i) => (
          <div
            key={i}
            className="flex items-center justify-between px-6 py-3"
            style={{
              borderBottom: i < recentOrders.length - 1 ? '1px solid var(--border)' : 'none',
            }}
          >
            <div className="flex flex-col gap-0.5">
              <span
                className="text-xs font-semibold"
                style={{ color: 'var(--foreground)', fontSize: '12px' }}
              >
                {order.name}
              </span>
              <span className="text-xs" style={{ color: 'var(--muted-foreground)', fontSize: '9px' }}>
                {order.date}
              </span>
            </div>
            <Badge variant={order.variant} className="rounded-none text-[10px] tracking-widest">
              {order.status}
            </Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
