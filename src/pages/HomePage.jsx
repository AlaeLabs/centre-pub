import Hero from '../components/sections/Hero'
import AboutPreview from '../components/sections/AboutPreview'
import ServicesPreview from '../components/sections/ServicesPreview'
import ProcessSteps from '../components/sections/ProcessSteps'
import PortfolioPreview from '../components/sections/PortfolioPreview'
import TestimonialsPreview from '../components/sections/TestimonialsPreview'
import PricingPreview from '../components/sections/PricingPreview'
import FaqSection from '../components/sections/FaqSection'
import ContactSection from '../components/sections/ContactSection'
import CtaSection from '../components/sections/CtaSection'

export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <ProcessSteps />
      <PortfolioPreview />
      <TestimonialsPreview />
      <PricingPreview />
      <FaqSection />
      <ContactSection />
      <CtaSection />
    </div>
  )
}
