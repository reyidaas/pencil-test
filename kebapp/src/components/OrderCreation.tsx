import { Minus, Plus, Zap } from 'lucide-react'
import { Checkbox } from '#/components/ui/checkbox'
import { Separator } from '#/components/ui/separator'

const orderItems = [
  { name: 'DONER_KEBAB_WRAP', price: '$12.99' },
  { name: 'ADANA_KEBAB_PLATE', price: '$14.99' },
  { name: 'CHICKEN_SHISH_SKEWER', price: '$11.49' },
]

const extras = [
  { label: 'EXTRA SAUCE', checked: true },
  { label: 'HOT PEPPERS', checked: true },
  { label: 'EXTRA MEAT', checked: false },
  { label: 'HUMMUS', checked: false },
  { label: 'PICKLED ONIONS', checked: false },
  { label: 'GARLIC YOGURT', checked: true },
]

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="text-xs font-bold tracking-widest"
      style={{ color: 'var(--muted-foreground)', fontSize: '11px', letterSpacing: '0.5px' }}
    >
      {children}
    </div>
  )
}

export function OrderCreation() {
  return (
    <div className="flex flex-col gap-4">
      {/* Title */}
      <h2
        className="font-sans text-lg font-semibold md:text-xl"
        style={{
          color: 'var(--foreground)',
          fontFamily: 'Space Grotesk',
        }}
      >
        ORDER CREATION
      </h2>

      <div
        className="flex flex-col gap-4 rounded-2xl p-4 md:gap-6 md:rounded-none md:p-6"
        style={{
          backgroundColor: 'var(--card)',
          border: '1px solid var(--border)',
        }}
      >
        {/* Item selection */}
        <div className="flex flex-col gap-2">
          <SectionLabel>// SELECT ITEMS</SectionLabel>
          <div className="flex flex-col gap-1.5 md:gap-2">
            {orderItems.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between px-3 py-2.5 md:px-4 md:py-3"
                style={{ backgroundColor: 'var(--secondary)' }}
              >
                <span
                  className="text-xs font-medium"
                  style={{ color: 'var(--foreground)', fontSize: '12px' }}
                >
                  {item.name}
                </span>
                <span
                  className="text-xs font-semibold"
                  style={{ color: 'var(--primary)', fontSize: '12px' }}
                >
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div className="flex flex-col gap-2">
          <SectionLabel>// QUANTITY</SectionLabel>
          <div className="flex items-center gap-3">
            <button
              className="flex h-9 w-9 items-center justify-center"
              style={{
                backgroundColor: 'var(--secondary)',
                border: '1px solid var(--border)',
              }}
            >
              <Minus size={16} style={{ color: 'var(--foreground)' }} />
            </button>
            <span
              className="font-sans text-lg font-bold"
              style={{ color: 'var(--foreground)', minWidth: '2rem', textAlign: 'center' }}
            >
              02
            </span>
            <button
              className="flex h-9 w-9 items-center justify-center"
              style={{ backgroundColor: 'var(--primary)' }}
            >
              <Plus size={16} style={{ color: 'var(--primary-foreground)' }} />
            </button>
          </div>
        </div>

        {/* Extras */}
        <div className="flex flex-col gap-3">
          <SectionLabel>// EXTRAS &amp; TOPPINGS</SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            {extras.map((extra) => (
              <label key={extra.label} className="flex cursor-pointer items-center gap-2">
                <Checkbox defaultChecked={extra.checked} className="rounded-none" />
                <span
                  className="text-xs font-medium"
                  style={{ color: 'var(--foreground)', fontSize: '12px', letterSpacing: '0.5px' }}
                >
                  {extra.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        <Separator />

        {/* Footer */}
        <div className="flex items-center justify-between">
          <span
            className="font-sans text-xl font-bold tracking-tight md:text-2xl"
            style={{
              color: 'var(--foreground)',
              letterSpacing: '-0.5px',
              fontFamily: 'Space Grotesk',
            }}
          >
            TOTAL: $40.47
          </span>
          <button
            className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold tracking-widest"
            style={{
              backgroundColor: 'var(--primary)',
              color: 'var(--primary-foreground)',
              fontFamily: 'JetBrains Mono',
            }}
          >
            <Zap size={14} />
            ORDER
          </button>
        </div>
      </div>
    </div>
  )
}
