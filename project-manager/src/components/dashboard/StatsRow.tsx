import { Card, CardContent } from '#/components/ui/card'
import { Badge } from '#/components/ui/badge'
import { cn } from '#/lib/utils'
import type { Stat, StatVariant } from './types'

const BADGE_STYLES: Record<StatVariant, string> = {
  positive: 'bg-green-500/15 text-green-400 border-0 hover:bg-green-500/15',
  danger: 'bg-red-500/15 text-red-400 border-0 hover:bg-red-500/15',
  neutral: 'bg-muted text-muted-foreground border-0 hover:bg-muted',
}

function StatCard({ label, value, change, variant }: Stat) {
  return (
    <Card>
      <CardContent className="pt-5">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-3xl font-bold text-foreground mt-1 leading-tight">
          {value}
        </p>
        <Badge className={cn('mt-2 text-xs', BADGE_STYLES[variant])}>
          {change}
        </Badge>
      </CardContent>
    </Card>
  )
}

export function StatsRow({ stats }: { stats: Stat[] }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  )
}
