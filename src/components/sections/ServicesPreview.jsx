import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { SERVICES } from '../../lib/data'
import servicesImg from '../../assets/illustrations/illustration-website-builder.png'

export default function ServicesPreview() {
  const { user } = useAuth()

  return (
    <section id="services" className="bg-bg-alt py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">Nos services</div>
            <h2 className="text-[clamp(28px,5vw,48px)] leading-tight mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Tout ce dont votre marque a besoin
            </h2>
            <p className="text-text-muted text-lg">
              De l'impression offset au design digital, nous couvrons tous vos besoins en communication visuelle.
            </p>
          </div>
          <img src={servicesImg} alt="Services Centre Pub" className="hidden md:block w-[300px] h-auto flex-shrink-0" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <Link key={service.id} to={user ? `/dashboard/new-request/${service.id}` : '/signup'}
              className="group block border border-border rounded-2xl p-6 hover:border-accent-ink transition-all bg-bg">
              <div className="text-3xl mb-4">{service.icon}</div>
              <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">{service.category}</div>
              <h3 className="text-xl mb-2 group-hover:opacity-60 transition-opacity" style={{ fontFamily: 'var(--font-heading)' }}>
                {service.name}
              </h3>
              <p className="text-text-muted text-sm mb-4">{service.shortDesc}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{service.price}</span>
                <span className="text-text-muted">{service.turnaround}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
