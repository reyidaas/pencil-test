import { Badge } from '#/components/ui/badge'

const metrics = [
  { label: 'TOTAL ORDERS', value: '247', badge: '+18%' },
  { label: 'LOYALTY POINTS', value: '1,580', badge: '+240' },
  { label: 'ACTIVE ORDER', value: '#ORD-2847', badge: '[PREPARING]' },
]

function StatCard({ label, value, badge }: { label: string; value: string; badge: string }) {
  return (
    <div
      className="flex-1 p-5"
      style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
    >
      <div
        className="mb-1 text-xs font-bold tracking-widest"
        style={{ color: 'var(--muted-foreground)', fontSize: '11px', letterSpacing: '0.5px' }}
      >
        {label}
      </div>
      <div
        className="font-sans text-3xl font-bold leading-none tracking-tight"
        style={{ color: 'var(--foreground)', letterSpacing: '-1px' }}
      >
        {value}
      </div>
      <Badge
        className="mt-2 rounded-none border-0 px-2 py-0.5 text-[11px] font-bold tracking-widest"
        style={{ backgroundColor: 'rgba(234, 179, 8, 0.2)', color: 'var(--primary)' }}
      >
        {badge}
      </Badge>
    </div>
  )
}

function MobileStatCard({ label, value, badge }: { label: string; value: string; badge: string }) {
  return (
    <div
      className="flex flex-1 flex-col gap-2 p-4"
      style={{
        backgroundColor: '#171717',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '16px',
      }}
    >
      <div
        className="text-[10px] font-bold tracking-widest"
        style={{ color: '#a3a3a3', letterSpacing: '0.5px', fontFamily: 'JetBrains Mono' }}
      >
        {label}
      </div>
      <div className="flex items-center gap-2">
        <span
          className="font-sans text-3xl font-bold"
          style={{ color: '#fafafa', fontFamily: 'Space Grotesk' }}
        >
          {value}
        </span>
        <div
          className="px-2 py-1 text-[10px] font-bold"
          style={{
            backgroundColor: 'rgba(234,179,8,0.2)',
            color: '#eab308',
            borderRadius: '8px',
            fontFamily: 'JetBrains Mono',
          }}
        >
          {badge}
        </div>
      </div>
    </div>
  )
}

export function StatsBar() {
  return (
    <>
      {/* Desktop */}
      <div className="hidden gap-4 md:flex">
        {metrics.map((m) => (
          <StatCard key={m.label} {...m} />
        ))}
      </div>

      {/* Mobile */}
      <div className="flex flex-col gap-3 md:hidden">
        <div className="flex gap-3">
          <MobileStatCard label={metrics[0].label} value={metrics[0].value} badge={metrics[0].badge} />
          <MobileStatCard label={metrics[1].label} value={metrics[1].value} badge={metrics[1].badge} />
        </div>
        {/* Banner card */}
        <div
          className="flex items-center justify-between p-4"
          style={{
            backgroundColor: '#171717',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '16px',
          }}
        >
          <div className="flex flex-col gap-1">
            <span
              className="text-[10px] font-bold tracking-widest"
              style={{ color: '#a3a3a3', fontFamily: 'JetBrains Mono', letterSpacing: '0.5px' }}
            >
              ACTIVE ORDER
            </span>
            <span
              className="text-base font-semibold"
              style={{ color: '#fafafa', fontFamily: 'JetBrains Mono' }}
            >
              #ORD-2847
            </span>
          </div>
          <div
            className="px-3 py-1.5 text-[11px] font-bold"
            style={{
              backgroundColor: 'rgba(234,179,8,0.2)',
              color: '#eab308',
              borderRadius: '8px',
              fontFamily: 'JetBrains Mono',
            }}
          >
            [PREPARING]
          </div>
        </div>
      </div>
    </>
  )
}
