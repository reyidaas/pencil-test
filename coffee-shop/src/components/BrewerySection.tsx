const ARTICLES = [
  {
    title: 'The Science of the Perfect Extraction',
    excerpt:
      'Grind size, water temperature, contact time — every variable matters. We break down the chemistry of a flawless espresso pull and show you how to replicate it at home.',
    tag: 'Technique',
    readTime: '6 min',
  },
  {
    title: 'From Cherry to Cup: Processing Methods Explained',
    excerpt:
      'Washed, natural, honey — the way a coffee cherry is processed shapes everything about the final flavor. A deep dive into the decisions farmers make on the drying bed.',
    tag: 'Sourcing',
    readTime: '9 min',
  },
  {
    title: 'Why Altitude Changes Everything',
    excerpt:
      'High-grown coffees develop slowly, accumulating denser cells and more complex sugars. The mountains don\'t just frame the farms — they write the flavor.',
    tag: 'Terroir',
    readTime: '5 min',
  },
  {
    title: 'Seasonal Roasting: Chasing the Harvest',
    excerpt:
      'Coffee is an agricultural product with seasons, and our roast profiles chase each harvest around the globe. A year in the roastery, told through lots and releases.',
    tag: 'Roasting',
    readTime: '7 min',
  },
]

export default function BrewerySection() {
  return (
    <section className="border-b border-[var(--ember-border-strong)]">
      {/* Section header */}
      <div className="border-b border-[var(--ember-border)] px-6 py-4 flex items-center justify-between">
        <span className="section-label">The Brewery — Field Notes & Stories</span>
        <a href="/headlines" className="section-label hover:text-[var(--ember-red)] transition-colors">
          All Articles →
        </a>
      </div>

      <div className="grid lg:grid-cols-[1fr_2fr]">
        {/* Left: featured image */}
        <div className="relative overflow-hidden bg-[#0d0b09] min-h-[400px] border-r border-[var(--ember-border)]">
          <img
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=900&auto=format&fit=crop"
            alt="Inside the roastery"
            className="absolute inset-0 h-full w-full object-cover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <span className="section-label text-white/60 block mb-3">Editor's Pick</span>
            <h2
              className="display-title text-3xl font-bold text-white leading-tight mb-4"
            >
              The Brewery
            </h2>
            <p className="text-sm text-white/60 leading-relaxed mb-6">
              Stories from origin, the roastery floor, and the curious minds behind every exceptional cup.
            </p>
            <a href="/headlines" className="btn-red text-xs">
              Read the Latest
            </a>
          </div>
        </div>

        {/* Right: article list */}
        <div className="divide-y divide-[var(--ember-border)]">
          {ARTICLES.map((article) => (
            <article
              key={article.title}
              className="group px-8 py-7 hover:bg-black/[0.02] transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="section-label text-[var(--ember-red)]">{article.tag}</span>
                    <span className="section-label">{article.readTime} read</span>
                  </div>
                  <h3
                    className="display-title text-xl font-bold text-[var(--ember-dark)] mb-3 leading-snug group-hover:text-[var(--ember-red)] transition-colors"
                  >
                    {article.title}
                  </h3>
                  <p className="text-sm text-[var(--ember-gray)] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
                <span className="text-[var(--ember-muted)] group-hover:text-[var(--ember-red)] transition-colors text-lg mt-1">→</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
