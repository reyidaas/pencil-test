import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '#/components/ui/card'

const W = 480
const H = 160
const MONTHS = ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']
const OPEN_DATA = [45, 55, 70, 60, 42, 30]
const RESOLVED_DATA = [18, 30, 42, 52, 60, 66]
const MAX_VAL = 80

function toPoints(data: number[]) {
  return data.map((v, i) => ({
    x: (i / (data.length - 1)) * W,
    y: H - (v / MAX_VAL) * H,
  }))
}

function toLinePath(data: number[]) {
  return toPoints(data)
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ')
}

function toAreaPath(data: number[]) {
  const pts = toPoints(data)
  const line = pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ')
  return `${line} L ${W} ${H} L 0 ${H} Z`
}

export function IssuesLineChart() {
  return (
    <Card className="flex flex-col overflow-hidden">
      <CardHeader className="border-b border-border pb-4">
        <CardTitle className="text-base">Issues Over Time</CardTitle>
        <CardDescription>
          Open vs resolved issues in the last 6 months
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <svg
          viewBox={`0 0 ${W} ${H + 32}`}
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="openGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#facc15" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="resolvedGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#71717a" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#71717a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={toAreaPath(OPEN_DATA)} fill="url(#openGrad)" />
          <path
            d={toLinePath(OPEN_DATA)}
            fill="none"
            stroke="#facc15"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d={toAreaPath(RESOLVED_DATA)} fill="url(#resolvedGrad)" />
          <path
            d={toLinePath(RESOLVED_DATA)}
            fill="none"
            stroke="#71717a"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {MONTHS.map((m, i) => (
            <text
              key={m}
              x={(i / (MONTHS.length - 1)) * W}
              y={H + 16}
              textAnchor="middle"
              fontSize="10"
              fill="#71717a"
            >
              {m}
            </text>
          ))}
          <rect
            x={W - 130}
            y={H + 22}
            width={8}
            height={8}
            rx="2"
            fill="#facc15"
          />
          <text x={W - 118} y={H + 30} fontSize="10" fill="#71717a">
            Open
          </text>
          <rect
            x={W - 75}
            y={H + 22}
            width={8}
            height={8}
            rx="2"
            fill="#71717a"
          />
          <text x={W - 63} y={H + 30} fontSize="10" fill="#71717a">
            Resolved
          </text>
        </svg>
      </CardContent>
    </Card>
  )
}
