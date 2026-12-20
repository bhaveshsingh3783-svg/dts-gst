import ConstellationBackground from '@/components/landing/ConstellationBackground'
import Navbar from '@/components/landing/Navbar'
import Hero from '@/components/landing/Hero'
import TaxCalculator from '@/components/landing/TaxCalculator'
import SheetPreview from '@/components/landing/SheetPreview'
import WidgetGrid from '@/components/landing/WidgetGrid'
import FeaturesBento from '@/components/landing/FeaturesBento'
import FounderSection from '@/components/landing/FounderSection'
import PricingCard from '@/components/landing/PricingCard'
import FAQ from '@/components/landing/FAQ'
import Footer from '@/components/landing/Footer'

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Interactive physics constellation background */}
      <ConstellationBackground />

      {/* Floating glass navigation */}
      <Navbar />

      {/* Hero section */}
      <Hero />

      {/* Interactive GST tax calculator */}
      <TaxCalculator />

      {/* Sheet preview with live tabs */}
      <SheetPreview />

      {/* Customizable compliance cockpit widget grid */}
      <WidgetGrid />

      {/* Features bento grid */}
      <FeaturesBento />

      {/* Founder spotlight and story */}
      <FounderSection />

      {/* Pricing card */}
      <PricingCard />

      {/* Interactive FAQ accordion */}
      <FAQ />

      {/* Footer */}
      <Footer />
    </main>
  )
}
