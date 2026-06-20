import { PORTFOLIO_ITEMS } from '../../lib/data'
import Doodle from '../ui/Doodle'

export default function PortfolioPreview() {
  return (
    <section id="portfolio" className="bg-bg-alt py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">Portfolio</div>
          <h2 className="text-[clamp(28px,5vw,48px)] leading-tight mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
            Nos réalisations
          </h2>
          <Doodle name="squiggle" className="w-32 h-auto text-accent mb-2" />
          <p className="text-text-muted text-lg max-w-xl">
            Découvrez comment nous avons aidé nos clients à atteindre leurs objectifs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_ITEMS.map((item) => (
            <div key={item.id} className="border border-border rounded-2xl p-6 bg-bg hover:border-accent-ink transition-colors">
              <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">{item.category}</div>
              <h3 className="text-lg font-medium mb-3" style={{ fontFamily: 'var(--font-heading)' }}>{item.client}</h3>
              <p className="text-text-muted text-sm mb-2"><span className="font-medium text-text">Problème :</span> {item.problem}</p>
              <p className="text-text-muted text-sm mb-3"><span className="font-medium text-text">Solution :</span> {item.solution}</p>
              <div className="inline-flex items-center gap-2 bg-accent-ink text-accent text-xs font-medium px-3 py-1.5 rounded-full">
                {item.metrics}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
