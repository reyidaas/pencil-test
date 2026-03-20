'use client'

import { useState } from 'react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section className="bg-[var(--ember-section-dark)] border-b border-white/10">
      <div className="px-6 py-24 text-center max-w-3xl mx-auto">
        <span className="section-label text-white/40 block mb-6">Newsletter</span>

        <h2
          className="display-title text-4xl font-bold text-white mb-5 leading-[1.02] sm:text-5xl lg:text-6xl"
        >
          Don't Miss a Single Roast.
        </h2>

        <p className="text-base text-white/50 leading-relaxed mb-10 max-w-md mx-auto">
          New releases, seasonal lots, stories from origin, and early access to limited batches —
          delivered to your inbox before anyone else.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-3 border border-white/20 px-8 py-4">
            <span className="text-sm text-white/70 tracking-wide">You're on the list. Thank you.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 bg-white/8 border border-white/20 px-5 py-3.5 text-sm text-white placeholder:text-white/30 outline-none focus:border-white/40 transition-colors"
            />
            <button type="submit" className="btn-red whitespace-nowrap">
              Sign Up
            </button>
          </form>
        )}

        <p className="mt-6 text-xs text-white/25">
          No spam. Unsubscribe any time. We respect your inbox as much as your cup.
        </p>
      </div>
    </section>
  )
}
