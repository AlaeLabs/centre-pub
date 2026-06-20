import { TESTIMONIALS } from '../../lib/data'
import testimonialsImg from '../../assets/illustrations/illustration-rating-laptop.png'

export default function TestimonialsPreview() {
  return (
    <section id="testimonials" className="bg-bg py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div>
            <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">Témoignages</div>
            <h2 className="text-[clamp(28px,5vw,48px)] leading-tight mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Ce que disent nos clients
            </h2>
          </div>
          <img src={testimonialsImg} alt="Témoignages Centre Pub" className="hidden md:block w-[280px] h-auto flex-shrink-0" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="border border-border rounded-2xl p-6">
              <p className="text-text-muted leading-relaxed mb-6 italic" style={{ fontFamily: 'var(--font-display)' }}>"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-bg-alt rounded-full flex items-center justify-center text-sm font-medium">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-text-muted">{t.role} — {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
