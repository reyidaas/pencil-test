import { Search, ShoppingCart, Menu } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'

export function DashboardHeader() {
  return (
    <>
      {/* Desktop header */}
      <div className="hidden items-center justify-between md:flex">
        <h1
          className="font-sans text-4xl font-bold"
          style={{ color: 'var(--foreground)', letterSpacing: '-1px' }}
        >
          MENU // DASHBOARD
        </h1>
        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-2 px-3"
            style={{
              border: '1px solid var(--border)',
              backgroundColor: 'var(--secondary)',
              width: '280px',
            }}
          >
            <Search size={14} style={{ color: 'var(--muted-foreground)' }} />
            <Input
              className="h-9 rounded-none border-0 bg-transparent px-0 text-[13px] shadow-none placeholder:text-muted-foreground focus-visible:ring-0"
              placeholder="// SEARCH MENU..."
            />
          </div>
          <Button className="rounded-none text-[13px] tracking-widest">
            <ShoppingCart size={14} />
            NEW ORDER
          </Button>
        </div>
      </div>

      {/* Mobile header */}
      <div className="flex items-center justify-between md:hidden">
        <h1
          className="font-sans text-2xl font-bold"
          style={{ color: 'var(--foreground)', fontFamily: 'Space Grotesk' }}
        >
          MENU // DASHBOARD
        </h1>
        <div className="flex items-center gap-3">
          <Search size={20} style={{ color: 'var(--foreground)' }} />
          <Menu size={20} style={{ color: 'var(--foreground)' }} />
        </div>
      </div>
    </>
  )
}
