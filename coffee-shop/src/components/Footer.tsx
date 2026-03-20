const FOOTER_LINKS = {
  Coffee: ['Espresso Blends', 'Single Origins', 'Decaf', 'Cold Brew', 'Seasonal Roasts'],
  Headlines: ['Our Story', 'The Roastery', 'Sourcing', 'Sustainability', 'Press'],
  Shop: ['Coffee Subscriptions', 'Brewing Equipment', 'Merchandise', 'Gift Cards', 'Wholesale'],
  More: ['Find a Café', 'Events', 'Barista Training', 'Contact Us', 'Careers'],
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="px-6 py-16">
        {/* Brand */}
        <div className="mb-12 border-b border-white/10 pb-10">
          <div
            className="text-2xl font-bold tracking-[0.22em] uppercase text-white"
            style={{ fontFamily: 'Fraunces, Georgia, serif' }}
          >
            Ember & Oak
          </div>
          <p className="mt-2 text-sm text-white/40 max-w-xs">
            Specialty coffee roasted with care, sourced with intention, served with purpose.
          </p>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 mb-12">
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-4 text-xs font-700 tracking-[0.14em] uppercase text-white/90">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="/"
                      className="text-sm text-white/40 hover:text-white/80 transition-colors no-underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            &copy; {year} Ember & Oak Coffee Roasters. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((item) => (
              <a key={item} href="/" className="text-xs text-white/30 hover:text-white/60 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
