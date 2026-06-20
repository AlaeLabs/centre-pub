import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { SERVICES } from '../lib/data'

const CATEGORIES = ['Tous', ...new Set(SERVICES.map(s => s.category))]

export default function ServicesPage() {
  const [filter, setFilter] = useState('Tous')
  const { user } = useAuth()
  const navigate = useNavigate()

  const filtered = filter === 'Tous' ? SERVICES : SERVICES.filter(s => s.category === filter)

  return (
    <div className="bg-bg min-h-screen">
      <section className="pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">Services</div>
          <h1 className="text-[clamp(32px,6vw,56px)] leading-tight mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Nos services
          </h1>
          <p className="text-text-muted text-lg max-w-2xl">
            Explorez notre gamme complète de services en impression, design et communication digitale. Chaque service est adapté aux besoins spécifiques du marché marocain.
          </p>
        </div>
      </section>

      <section className="pb-8">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${filter === cat ? 'bg-accent-ink text-accent border-accent-ink' : 'bg-bg text-text-muted border-border hover:border-accent-ink hover:text-text'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((service) => (
              <div key={service.id} className="border border-border rounded-2xl p-6 hover:border-accent-ink transition-colors group">
                <div className="text-3xl mb-4">{service.icon}</div>
                <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">{service.category}</div>
                <h3 className="text-xl mb-2 group-hover:opacity-60 transition-opacity" style={{ fontFamily: 'var(--font-heading)' }}>
                  {service.name}
                </h3>
                <p className="text-text-muted text-sm mb-4 flex-1">{service.description}</p>
                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="font-medium">{service.price}</span>
                  <span className="text-text-muted">{service.turnaround}</span>
                </div>
                <button onClick={() => user ? navigate(`/dashboard/new-request/${service.id}`) : navigate('/login')}
                  className="w-full border border-border rounded-full py-2.5 text-sm font-medium hover:bg-accent-ink hover:text-accent hover:border-accent-ink transition-colors">
                  Demander ce service
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
