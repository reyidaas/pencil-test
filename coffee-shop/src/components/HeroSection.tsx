export default function HeroSection() {
  return (
    <section className="border-b border-[var(--ember-border-strong)]">
      <div className="grid lg:grid-cols-2 min-h-[680px]">
        {/* Left: image */}
        <div className="relative overflow-hidden bg-[#1a1412] min-h-[400px] lg:min-h-0">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop"
            alt="Hands cupping a dark espresso"
            className="absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />

          {/* Bottom caption */}
          <div className="absolute bottom-0 left-0 right-0 border-t border-white/20 px-6 py-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/60 tracking-widest uppercase">Ethiopia Yirgacheffe</span>
              <span className="text-xs text-white/40">Light Roast · Lot #24</span>
            </div>
          </div>
        </div>

        {/* Right: text */}
        <div className="flex flex-col justify-between border-l border-[var(--ember-border-strong)] px-8 py-12 lg:px-14 lg:py-16">
          {/* Section label */}
          <div className="flex items-center justify-between mb-8">
            <span className="section-label">Featured Roast</span>
            <span className="section-label">Issue No. 24</span>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <h1
              className="display-title mb-6 text-4xl font-bold text-[var(--ember-dark)] lg:text-5xl xl:text-[3.5rem] leading-[1.0]"
            >
              Is Your Morning Coffee Holding You Back?
            </h1>

            <p className="mb-8 text-base text-[var(--ember-gray)] leading-relaxed max-w-md">
              We source single-origin beans from the world's finest micro-lots, then roast them
              in small batches to unlock their full potential. Your cup deserves better.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a href="/order" className="btn-red">
                Order Now
              </a>
              <a
                href="/blends"
                className="text-xs font-700 tracking-[0.12em] uppercase text-[var(--ember-black)] border-b border-[var(--ember-border-strong)] pb-0.5 hover:border-[var(--ember-red)] hover:text-[var(--ember-red)] transition-colors"
              >
                Explore Blends
              </a>
            </div>

            {/* Coffee stats */}
            <div className="grid grid-cols-3 gap-4 border-t border-[var(--ember-border)] pt-8">
              {[
                { label: 'Altitude', value: '2,100m' },
                { label: 'Process', value: 'Washed' },
                { label: 'Notes', value: 'Berry, Jasmine' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="section-label mb-1">{label}</div>
                  <div className="text-sm font-600 text-[var(--ember-dark)]">{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom nav hint */}
          <div className="mt-10 pt-6 border-t border-[var(--ember-border)]">
            <span className="section-label">Scroll to explore ↓</span>
          </div>
        </div>
      </div>
    </section>
  )
}
