import { Link } from 'react-router-dom'

export default function CtaSection() {
  return (
    <section className="bg-accent-ink py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <h2 className="text-accent text-[clamp(28px,5vw,48px)] leading-tight mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
          Prêt à lancer votre projet ?
        </h2>
        <p className="text-text-muted text-lg mb-10 max-w-xl mx-auto">
          Créez votre compte et soumettez votre première demande en quelques clics.
        </p>
        <Link to="/signup" className="pill-btn inline-flex items-center justify-center bg-accent text-accent-ink rounded-full text-[15px] px-8 py-3 font-medium hover:bg-accent/80 transition-colors">
          Commencer maintenant
        </Link>
      </div>
    </section>
  )
}
