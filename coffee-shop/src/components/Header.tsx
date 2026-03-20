import { Link } from '@tanstack/react-router'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[var(--ember-cream)]">
      {/* Top ticker bar */}
      <div className="border-b border-[var(--ember-border)] border-t border-t-[var(--ember-border-strong)]">
        <div className="flex items-center justify-between px-6 py-1.5">
          <span className="section-label">Est. 2014 · Single Origin · Small Batch</span>
          <span className="section-label hidden sm:block">Free shipping on orders over $50</span>
          <div className="flex items-center gap-4">
            <a href="/shop" className="section-label hover:text-[var(--ember-red)] transition-colors">Shop</a>
            <a href="/find-us" className="section-label hover:text-[var(--ember-red)] transition-colors">Find Us</a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-[var(--ember-border-strong)]">
        <nav className="flex items-center justify-between px-6 py-3">
          {/* Left nav */}
          <div className="flex items-center gap-6">
            <Link to="/" className="nav-link">Menu</Link>
            <Link to="/" className="nav-link hidden sm:inline-flex">Roastery</Link>
            <Link to="/" className="nav-link hidden md:inline-flex">Blends</Link>
          </div>

          {/* Brand */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2 no-underline">
            <div className="text-center">
              <div
                className="text-xl font-bold tracking-[0.22em] uppercase text-[var(--ember-dark)]"
                style={{ fontFamily: 'Fraunces, Georgia, serif' }}
              >
                Ember & Oak
              </div>
              <div className="section-label mt-0.5">Specialty Coffee Roasters</div>
            </div>
          </Link>

          {/* Right nav */}
          <div className="flex items-center gap-6">
            <Link to="/" className="nav-link hidden md:inline-flex">The Headlines</Link>
            <Link to="/" className="nav-link hidden sm:inline-flex">Subscriptions</Link>
            <a href="/order" className="btn-red text-xs">
              Order Now
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
