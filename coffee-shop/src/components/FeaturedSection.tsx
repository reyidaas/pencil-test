const FEATURED = [
  {
    id: 'organically',
    label: 'Organically',
    title: 'Organically Grown',
    subtitle: 'Colombia · Medium Roast',
    desc: 'Cultivated on family farms in the misty highlands of Huila, these beans carry the terroir of rich volcanic soil and mountain air — sweet, balanced, and endlessly drinkable.',
    img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800&auto=format&fit=crop',
    imgAlt: 'Close-up of dark coffee beans',
  },
  {
    id: 'supremo',
    label: 'Supremo',
    title: 'Supremo Blend',
    subtitle: 'Multi-Origin · Dark Roast',
    desc: 'Our signature espresso blend. Bold, full-bodied, and rich with dark chocolate and dried fig. The workhorse of every good morning and the spirit of every late evening.',
    img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop',
    imgAlt: 'Espresso shot with crema',
  },
  {
    id: 'storytelling',
    label: 'Storytelling',
    title: 'The Storyteller',
    subtitle: 'Kenya · Light Roast',
    desc: 'Every great narrative begins with an opening line. This bright, wine-like Kenyan AA opens with blackcurrant and closes with a long, clean finish that lingers like a good chapter.',
    img: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=800&auto=format&fit=crop',
    imgAlt: 'Coffee cherries being sorted by hand',
  },
]

export default function FeaturedSection() {
  return (
    <section className="border-b border-[var(--ember-border-strong)]">
      {/* Section header */}
      <div className="border-b border-[var(--ember-border)] px-6 py-4 flex items-center justify-between">
        <span className="section-label">Current Roasts</span>
        <a
          href="/shop"
          className="section-label hover:text-[var(--ember-red)] transition-colors"
        >
          View All →
        </a>
      </div>

      {/* Three columns */}
      <div className="grid md:grid-cols-3 divide-x divide-[var(--ember-border)]">
        {FEATURED.map((item) => (
          <article key={item.id} className="group flex flex-col">
            {/* Image */}
            <div className="relative overflow-hidden aspect-[4/3] bg-[#1a1412]">
              <img
                src={item.img}
                alt={item.imgAlt}
                className="h-full w-full object-cover grayscale opacity-80 group-hover:opacity-90 group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute top-3 left-3">
                <span
                  className="text-[0.6rem] font-700 tracking-[0.15em] uppercase bg-[var(--ember-cream)] px-2 py-1"
                >
                  {item.label}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 p-6 border-t border-[var(--ember-border)]">
              <div className="section-label mb-3">{item.subtitle}</div>
              <h2
                className="display-title text-xl font-bold text-[var(--ember-dark)] mb-3 leading-tight"
              >
                {item.title}
              </h2>
              <p className="text-sm text-[var(--ember-gray)] leading-relaxed flex-1">
                {item.desc}
              </p>
              <div className="mt-5 pt-4 border-t border-[var(--ember-border)]">
                <a
                  href={`/shop/${item.id}`}
                  className="section-label hover:text-[var(--ember-red)] transition-colors"
                >
                  Shop This Roast →
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
