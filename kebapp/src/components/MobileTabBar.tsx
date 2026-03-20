import { useState, useRef } from 'react'
import { Menu, ShoppingCart, Flame, User } from 'lucide-react'

const tabs = [
  { icon: Menu, label: 'MENU' },
  { icon: ShoppingCart, label: 'ORDERS' },
  { icon: Flame, label: 'POPULAR' },
  { icon: User, label: 'ACCOUNT' },
]

const DRAG_THRESHOLD = 6

export function MobileTabBar() {
  const [activeTab, setActiveTab] = useState(0)
  // fractional tab position (null = idle, number = dragging/settling)
  const [tabPos, setTabPos] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const pointerStartX = useRef(0)
  const startTabRef = useRef(0)
  const hasMovedRef = useRef(false)

  const isDragging = tabPos !== null
  const currentPos = tabPos ?? activeTab

  const getTabWidthPx = () => {
    const w = containerRef.current?.offsetWidth ?? 0
    return (w - 8) / tabs.length // 8 = total horizontal padding inside pill
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    pointerStartX.current = e.clientX
    startTabRef.current = activeTab
    hasMovedRef.current = false
    setTabPos(activeTab)
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (tabPos === null) return
    const delta = e.clientX - pointerStartX.current
    if (!hasMovedRef.current && Math.abs(delta) < DRAG_THRESHOLD) return
    hasMovedRef.current = true
    const tw = getTabWidthPx()
    const clamped = Math.max(-0.25, Math.min(tabs.length - 0.75, startTabRef.current + delta / tw))
    setTabPos(clamped)
  }

  const handlePointerUp = (e: React.PointerEvent) => {
    if (tabPos === null) return
    if (!hasMovedRef.current) {
      // Pure tap → find which tab was tapped by x position
      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) {
        const rel = e.clientX - rect.left - 4
        const tw = getTabWidthPx()
        const tapped = Math.max(0, Math.min(tabs.length - 1, Math.floor(rel / tw)))
        setActiveTab(tapped)
      }
    } else {
      // Drag end → snap to nearest
      const nearest = Math.max(0, Math.min(tabs.length - 1, Math.round(tabPos)))
      setActiveTab(nearest)
    }
    setTabPos(null)
  }

  // Stretch the pill horizontally when between tabs (liquid feel)
  const distFromSnap = currentPos - Math.round(currentPos)
  const stretch = isDragging ? 1 + Math.abs(distFromSnap) * 0.12 : 1
  const squish = isDragging ? 1 - Math.abs(distFromSnap) * 0.04 : 1

  const displayTab = Math.max(0, Math.min(tabs.length - 1, Math.round(currentPos)))

  return (
    <div className="px-[21px] pb-[21px] pt-3" style={{ backgroundColor: '#0a0a0a' }}>
      {/* Glass container */}
      <div
        ref={containerRef}
        className="relative flex h-[62px] items-center p-1"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          touchAction: 'none',
          userSelect: 'none',
          cursor: isDragging ? 'grabbing' : 'default',
          // Frosted glass container
          background:
            'linear-gradient(160deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
          border: '1px solid rgba(255,255,255,0.13)',
          borderRadius: '36px',
          backdropFilter: 'blur(48px) saturate(220%) brightness(0.95)',
          WebkitBackdropFilter: 'blur(48px) saturate(220%) brightness(0.95)',
          boxShadow: [
            'inset 0 1.5px 0 rgba(255,255,255,0.14)',
            'inset 0 -1px 0 rgba(0,0,0,0.5)',
            'inset 1px 0 0 rgba(255,255,255,0.05)',
            '0 8px 40px rgba(0,0,0,0.55)',
            '0 2px 8px rgba(0,0,0,0.35)',
          ].join(', '),
        }}
      >
        {/* Inner top-edge rim light */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '12px',
            right: '12px',
            height: '1px',
            background: 'rgba(255,255,255,0.18)',
            borderRadius: '999px',
            pointerEvents: 'none',
          }}
        />

        {/* ── Liquid glass pill ── */}
        <div
          style={{
            position: 'absolute',
            top: 4,
            height: 'calc(100% - 8px)',
            width: `calc(${100 / tabs.length}% - 2px)`,
            // percentage-based left so it works at any container width
            left: `calc(${currentPos * (100 / tabs.length)}% + 1px)`,
            borderRadius: isDragging ? '16px' : '26px',
            transform: `scaleX(${stretch}) scaleY(${squish})`,
            transformOrigin: 'center',
            willChange: 'left, transform',
            transition: isDragging
              ? 'border-radius 0.15s ease'
              : [
                  'left 0.52s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  'border-radius 0.3s ease',
                  'box-shadow 0.3s ease',
                ].join(', '),
            // Amber glass base
            background:
              'linear-gradient(155deg, rgba(252,218,52,0.92) 0%, rgba(234,179,8,0.97) 40%, rgba(187,130,4,0.96) 100%)',
            boxShadow: isDragging
              ? [
                  '0 6px 32px rgba(234,179,8,0.7)',
                  '0 2px 8px rgba(234,179,8,0.4)',
                  'inset 0 1.5px 0 rgba(255,255,255,0.65)',
                  'inset 0 -1.5px 0 rgba(120,80,0,0.35)',
                  '0 0 0 1px rgba(255,255,255,0.22)',
                ].join(', ')
              : [
                  '0 3px 18px rgba(234,179,8,0.45)',
                  'inset 0 1.5px 0 rgba(255,255,255,0.55)',
                  'inset 0 -1.5px 0 rgba(120,80,0,0.25)',
                ].join(', '),
          }}
        >
          {/* Primary specular — bright top highlight (glass sheen) */}
          <div
            style={{
              position: 'absolute',
              top: '2px',
              left: '10%',
              right: '10%',
              height: '42%',
              borderRadius: '20px 20px 60% 60%',
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.52) 0%, rgba(255,255,255,0.0) 100%)',
              pointerEvents: 'none',
            }}
          />
          {/* Secondary specular — subtle bottom reflection */}
          <div
            style={{
              position: 'absolute',
              bottom: '2px',
              left: '20%',
              right: '20%',
              height: '22%',
              borderRadius: '60% 60% 20px 20px',
              background:
                'linear-gradient(0deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.0) 100%)',
              pointerEvents: 'none',
            }}
          />
          {/* Glass rim border */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 'inherit',
              border: '1px solid rgba(255,255,255,0.32)',
              pointerEvents: 'none',
            }}
          />
          {/* Drag glow halo (only visible while dragging) */}
          {isDragging && (
            <div
              style={{
                position: 'absolute',
                inset: '-6px',
                borderRadius: '32px',
                background: 'rgba(234,179,8,0.18)',
                filter: 'blur(8px)',
                pointerEvents: 'none',
              }}
            />
          )}
        </div>

        {/* Tab buttons (z-index above pill for interaction) */}
        {tabs.map(({ icon: Icon, label }, i) => {
          const isActive = displayTab === i
          return (
            <div
              key={label}
              className="relative z-10 flex flex-1 flex-col items-center justify-center gap-1 h-full"
              style={{ pointerEvents: 'none' }} // container captures all pointer events
            >
              <Icon
                size={18}
                style={{
                  color: isActive ? '#713f12' : 'rgba(163,163,163,0.65)',
                  transform: isActive
                    ? isDragging ? 'scale(1.06)' : 'scale(1.12)'
                    : 'scale(1)',
                  filter: isActive ? 'none' : 'none',
                  transition:
                    'color 0.22s ease, transform 0.42s cubic-bezier(0.34,1.56,0.64,1)',
                }}
              />
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  fontFamily: 'JetBrains Mono',
                  color: isActive ? '#713f12' : 'rgba(115,115,115,0.7)',
                  transition: 'color 0.22s ease',
                }}
              >
                {label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
