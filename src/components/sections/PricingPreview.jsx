import { Link } from 'react-router-dom'
import { PRICING_PACKAGES } from '../../lib/data'

export default function PricingPreview() {
  return (
    <section id="pricing" className="bg-bg-alt py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">Tarifs</div>
          <h2 className="text-[clamp(28px,5vw,48px)] leading-tight mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Des prix clairs, sans surprises
          </h2>
          <p className="text-text-muted text-lg max-w-xl">
            Choisissez l'offre qui correspond à vos besoins, ou demandez un devis personnalisé.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRICING_PACKAGES.map((pkg, i) => (
            <div key={i} className={`border rounded-2xl p-6 bg-bg ${pkg.popular ? 'border-accent-ink ring-1 ring-accent-ink' : 'border-border'}`}>
              {pkg.popular && <div className="text-xs font-medium bg-accent-ink text-accent px-3 py-1 rounded-full inline-block mb-4">Populaire</div>}
              <h3 className="text-xl mb-1" style={{ fontFamily: 'var(--font-heading)' }}>{pkg.name}</h3>
              <p className="text-text-muted text-sm mb-4">{pkg.description}</p>
              <div className="mb-6">
                <span className="text-3xl font-medium" style={{ fontFamily: 'var(--font-display)' }}>{pkg.price}</span>
                {pkg.period && <span className="text-text-muted text-sm ml-1">/ {pkg.period}</span>}
              </div>
              <ul className="space-y-2 mb-6">
                {pkg.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-text-muted">
                    <span className="text-text mt-0.5">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link to="/signup" className={`block text-center py-3 rounded-full text-sm font-medium transition-colors ${pkg.popular ? 'bg-accent-ink text-accent hover:bg-accent-ink/80' : 'border border-border hover:border-accent-ink'}`}>
                {pkg.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
