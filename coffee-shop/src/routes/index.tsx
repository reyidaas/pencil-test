import { createFileRoute } from '@tanstack/react-router'
import HeroSection from '#/components/HeroSection'
import FeaturedSection from '#/components/FeaturedSection'
import CraftSection from '#/components/CraftSection'
import BrewerySection from '#/components/BrewerySection'
import NewsletterSection from '#/components/NewsletterSection'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedSection />
      <CraftSection />
      <BrewerySection />
      <NewsletterSection />
    </main>
  )
}
