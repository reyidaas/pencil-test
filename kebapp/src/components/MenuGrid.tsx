import { Plus } from 'lucide-react'
import { Button } from '#/components/ui/button'

const menuItems = [
  { name: 'DONER KEBAB', price: '$12.99', color: '#3a2a1a' },
  { name: 'ADANA KEBAB', price: '$14.99', color: '#2a1a1a' },
  { name: 'CHICKEN SHISH', price: '$11.49', color: '#1a2a2a' },
  { name: 'LAMB KOFTE', price: '$13.99', color: '#2a1f1a' },
  { name: 'CHICKEN SHISH', price: '$11.49', color: '#1a2a1a' },
  { name: 'LAMB KOFTE', price: '$13.99', color: '#2a2a1a' },
]

function FoodCard({ item }: { item: (typeof menuItems)[0] }) {
  return (
    <div
      className="flex flex-1 flex-col overflow-hidden"
      style={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
    >
      <div
        className="flex h-40 items-center justify-center text-4xl"
        style={{ backgroundColor: item.color }}
      >
        🥙
      </div>
      <div className="flex flex-col gap-2 p-4">
        <div
          className="text-xs font-bold tracking-widest"
          style={{ color: 'var(--foreground)', fontSize: '13px', letterSpacing: '0.5px' }}
        >
          {item.name}
        </div>
        <div
          className="text-sm font-semibold"
          style={{ color: 'var(--primary)', fontSize: '14px' }}
        >
          {item.price}
        </div>
        <Button
          className="w-full rounded-none text-[11px] tracking-widest"
          size="sm"
        >
          <Plus size={12} />
          ADD TO ORDER
        </Button>
      </div>
    </div>
  )
}

function MobileFoodCard({ item }: { item: (typeof menuItems)[0] }) {
  return (
    <div
      className="flex flex-1 flex-col overflow-hidden"
      style={{
        backgroundColor: '#171717',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '16px',
      }}
    >
      <div
        className="flex h-[120px] items-center justify-center text-3xl"
        style={{ backgroundColor: item.color }}
      >
        🥙
      </div>
      <div className="flex flex-col gap-1.5 p-3">
        <div
          className="text-xs font-semibold"
          style={{ color: '#fafafa', fontFamily: 'JetBrains Mono', fontSize: '12px' }}
        >
          {item.name}
        </div>
        <div
          className="text-xs"
          style={{ color: '#a3a3a3', fontFamily: 'JetBrains Mono', fontSize: '12px' }}
        >
          {item.price}
        </div>
        <button
          className="flex h-8 w-full items-center justify-center text-[11px] font-bold"
          style={{
            backgroundColor: '#eab308',
            color: '#0a0a0a',
            borderRadius: '8px',
            fontFamily: 'JetBrains Mono',
          }}
        >
          ADD
        </button>
      </div>
    </div>
  )
}

export function MenuGrid() {
  return (
    <>
      {/* Desktop */}
      <div className="hidden flex-col gap-4 md:flex">
        <h2 className="font-sans text-lg font-semibold" style={{ color: 'var(--foreground)' }}>
          MOST POPULAR
        </h2>
        <div className="flex gap-4">
          {menuItems.slice(0, 4).map((item) => (
            <FoodCard key={item.name + item.color} item={item} />
          ))}
        </div>
      </div>

      {/* Mobile */}
      <div className="flex flex-col gap-4 md:hidden">
        <h2
          className="font-sans text-xl font-semibold"
          style={{ color: '#fafafa', fontFamily: 'Space Grotesk' }}
        >
          MOST POPULAR
        </h2>
        <div className="flex flex-col gap-3">
          {[0, 2, 4].map((rowStart) => (
            <div key={rowStart} className="flex gap-3">
              {menuItems.slice(rowStart, rowStart + 2).map((item) => (
                <MobileFoodCard key={item.name + item.color} item={item} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
