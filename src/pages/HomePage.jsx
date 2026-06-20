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
import IllustrationSection from '../components/sections/IllustrationSection'
import analyticsImg from '../assets/illustrations/illustration-brain-analytics.png'
import websiteImg from '../assets/illustrations/illustration-website-builder.png'
import panelsImg from '../assets/illustrations/illustration-website-panels.png'
import ratingImg from '../assets/illustrations/illustration-rating-laptop.png'

export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <AboutPreview />
      <ServicesPreview />

      <IllustrationSection
        image={analyticsImg}
        alt="Analytics & Strategy"
        title="Une stratégie qui fonctionne"
        text="On analyse votre marché, vos concurrents et votre audience pour créer des supports qui convertissent. Pas de guesswork — que des données."
        bg="bg-bg"
      />

      <ProcessSteps />

      <IllustrationSection
        image={websiteImg}
        alt="Design & Création"
        title="Du concept à la création"
        text="Notre équipe de designers transforme vos idées en visuels percutants. Chaque détail compte, de la typographie aux couleurs."
        reverse
        bg="bg-bg-alt"
      />

      <PortfolioPreview />
      <TestimonialsPreview />

      <IllustrationSection
        image={panelsImg}
        alt="Production & Impression"
        title="Production professionnelle"
        text="Impression offset haute qualité, contrôle rigoureux, livraison dans les délais. Vos supports sont entre de bonnes mains."
        bg="bg-bg"
      />

      <PricingPreview />

      <IllustrationSection
        image={ratingImg}
        alt="Satisfaction client"
        title="La satisfaction avant tout"
        text="Plus de 200 clients fidèles nous font confiance année après année. Votre satisfaction n'est pas une promesse, c'est notre mesure de succès."
        reverse
        bg="bg-bg-alt"
      />

      <FaqSection />
      <ContactSection />
      <CtaSection />
    </div>
  )
}
