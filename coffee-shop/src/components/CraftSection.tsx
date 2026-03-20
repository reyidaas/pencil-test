export default function CraftSection() {
  return (
    <section className="border-b border-[var(--ember-border-strong)]">
      <div className="grid lg:grid-cols-2 min-h-[560px]">
        {/* Left: image */}
        <div className="relative overflow-hidden bg-[#0f0d0b] min-h-[360px] lg:min-h-0">
          <img
            src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=1200&auto=format&fit=crop"
            alt="Barista at work in the roastery"
            className="absolute inset-0 h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {/* Year badge */}
          <div className="absolute bottom-6 left-6 border border-white/30 px-4 py-3">
            <div className="text-[0.6rem] text-white/60 tracking-widest uppercase mb-1">Founded</div>
            <div
              className="text-2xl font-bold text-white"
              style={{ fontFamily: 'Fraunces, Georgia, serif' }}
            >
              2014
            </div>
          </div>
        </div>

        {/* Right: text */}
        <div className="flex flex-col justify-center border-l border-[var(--ember-border-strong)] px-8 py-12 lg:px-14">
          <span className="section-label mb-6 block">About Us</span>

          <h2
            className="display-title text-4xl font-bold text-[var(--ember-dark)] mb-6 leading-[1.05] lg:text-5xl"
          >
            A Tradition of Craft
          </h2>

          <p className="text-base text-[var(--ember-gray)] leading-relaxed mb-5">
            For over a decade, Ember & Oak has traveled to origin, built relationships with
            farmers, and brought the most extraordinary coffees in the world back to your cup.
            We roast in small batches, by hand, every single day.
          </p>

          <p className="text-base text-[var(--ember-gray)] leading-relaxed mb-10">
            Our roastery in Portland, Oregon is open to the public. Watch the process, taste
            the results, and speak with the people behind every bean. Coffee is not a commodity
            to us — it is a living story.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 mb-10 pb-10 border-b border-[var(--ember-border)]">
            {[
              { num: '14+', desc: 'Years Roasting' },
              { num: '28', desc: 'Origin Countries' },
              { num: '340+', desc: 'Farmer Partners' },
            ].map(({ num, desc }) => (
              <div key={desc}>
                <div
                  className="text-2xl font-bold text-[var(--ember-dark)] mb-1"
                  style={{ fontFamily: 'Fraunces, Georgia, serif' }}
                >
                  {num}
                </div>
                <div className="section-label">{desc}</div>
              </div>
            ))}
          </div>

          <a href="/about" className="btn-dark self-start">
            See More
          </a>
        </div>
      </div>
    </section>
  )
}
