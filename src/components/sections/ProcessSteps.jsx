import { PROCESS_STEPS } from '../../lib/data'
import processImg from '../../assets/illustrations/illustration-brain-analytics.png'

export default function ProcessSteps() {
  return (
    <section id="process" className="bg-bg py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">Notre processus</div>
            <h2 className="text-[clamp(28px,5vw,48px)] leading-tight mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Comment ça marche
            </h2>
            <p className="text-text-muted text-lg">
              Un processus simple et transparent, de l'appel à la livraison.
            </p>
          </div>
          <img src={processImg} alt="Processus Centre Pub" className="hidden md:block w-[280px] h-auto flex-shrink-0" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((item, i) => (
            <div key={i} className="border border-border rounded-2xl p-6">
              <span className="text-sm font-medium text-text-muted mb-4 block">{item.step}</span>
              <h3 className="text-xl mb-3" style={{ fontFamily: 'var(--font-heading)' }}>{item.title}</h3>
              <p className="text-text-muted leading-relaxed text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
