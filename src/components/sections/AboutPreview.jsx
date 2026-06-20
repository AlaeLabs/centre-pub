import Doodle from '../ui/Doodle'
import aboutImg from '../../assets/illustrations/illustration-website-panels.png'

export default function AboutPreview() {
  return (
    <section id="about" className="bg-bg py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="relative inline-block">
              <Doodle name="circle-highlight" className="absolute -top-4 -left-6 w-[110%] h-auto text-accent opacity-40" />
              <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4 relative">À propos</div>
            </div>
            <h2 className="text-[clamp(28px,5vw,48px)] leading-tight mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
              On transforme vos idées en supports concrets
            </h2>
            <p className="text-text-muted text-lg leading-relaxed mb-4">
              Centre Pub est une agence de publication et d'impression basée à Casablanca. Depuis plus de 10 ans, nous accompagnons les entreprises marocaines dans leur communication visuelle.
            </p>
            <p className="text-text-muted text-lg leading-relaxed mb-8">
              De la création graphique à l'impression finale, nous gérons l'ensemble du processus pour vous offrir des résultats qui dépassent vos attentes.
            </p>
            <div className="flex gap-12">
              {[{ value: '500+', label: 'Projets réalisés' }, { value: '10+', label: "Années d'expérience" }, { value: '200+', label: 'Clients fidèles' }].map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl font-medium" style={{ fontFamily: 'var(--font-display)' }}>{stat.value}</div>
                  <div className="text-text-muted text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center items-center">
            <img src={aboutImg} alt="Centre Pub — Casablanca" className="w-full max-w-[560px] h-auto" />
          </div>
        </div>
      </div>
    </section>
  )
}
