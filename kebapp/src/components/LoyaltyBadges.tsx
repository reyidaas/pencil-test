import { Award } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { Card, CardHeader, CardContent } from '#/components/ui/card'
import { Progress } from '#/components/ui/progress'

const badges = [
  { id: 'FIRST_ORDER', desc: 'Placed first kebab order', earned: true },
  { id: 'KEBAB_MASTER', desc: 'Ordered 50+ kebabs', earned: true },
  { id: 'VIP_STATUS', desc: 'Reached loyalty level 3', earned: true },
  { id: 'SPICE_LORD', desc: 'Order extra spicy 20 times', earned: false },
  { id: 'SOCIAL_EATER', desc: 'Refer 10 friends to the app', earned: false },
  { id: 'WEEKLY_REG', desc: 'Order every week for a month', earned: false },
]

function BadgeItem({ badge }: { badge: (typeof badges)[0] }) {
  return (
    <div
      className="flex flex-1 flex-col items-center gap-2 p-4 text-center"
      style={{
        backgroundColor: 'var(--card)',
        border: '1px solid var(--border)',
        opacity: badge.earned ? 1 : 0.5,
      }}
    >
      <div
        className="flex h-12 w-12 items-center justify-center"
        style={{ backgroundColor: 'var(--secondary)' }}
      >
        <Award
          size={22}
          style={{ color: badge.earned ? 'var(--primary)' : 'var(--muted-foreground)' }}
        />
      </div>
      <div
        className="text-xs font-bold tracking-widest"
        style={{ color: 'var(--foreground)', fontSize: '11px', letterSpacing: '0.5px' }}
      >
        {badge.id}
      </div>
      <div
        className="text-xs font-medium"
        style={{ color: 'var(--muted-foreground)', fontSize: '11px' }}
      >
        {badge.desc}
      </div>
      <Badge
        variant={badge.earned ? 'default' : 'outline'}
        className="rounded-none text-[10px] tracking-widest"
      >
        {badge.earned ? '[EARNED]' : '[LOCKED]'}
      </Badge>
    </div>
  )
}

export function LoyaltyBadges() {
  return (
    <Card className="rounded-none shadow-none gap-0 py-0">
      <CardHeader className="border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span
              className="text-xs font-bold tracking-widest"
              style={{ color: 'var(--muted-foreground)', fontSize: '11px', letterSpacing: '0.5px' }}
            >
              LOYALTY_PROGRAM // BADGES
            </span>
            <span className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>
              Earn badges with every order
            </span>
          </div>
          <Badge
            variant="secondary"
            className="rounded-none text-[10px] tracking-widest"
          >
            LEVEL 3
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 p-6">
        <div className="flex gap-4">
          {badges.slice(0, 3).map((b) => (
            <BadgeItem key={b.id} badge={b} />
          ))}
        </div>
        <div className="flex gap-4">
          {badges.slice(3).map((b) => (
            <BadgeItem key={b.id} badge={b} />
          ))}
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span
              className="text-xs font-semibold"
              style={{ color: 'var(--muted-foreground)', fontSize: '10px', letterSpacing: '0.5px' }}
            >
              NEXT_BADGE: SPICE_LORD
            </span>
            <span
              className="text-xs font-semibold"
              style={{ color: 'var(--primary)', fontSize: '10px', letterSpacing: '0.5px' }}
            >
              12/20 ORDERS
            </span>
          </div>
          <Progress value={60} className="h-1.5 rounded-none" />
        </div>
      </CardContent>
    </Card>
  )
}
