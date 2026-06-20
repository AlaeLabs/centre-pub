import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { X } from 'lucide-react'

export default function AboutPage() {
  const [portfolio, setPortfolio] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null)

  const categories = ['All', 'Print', 'Digital', 'Corporate']

  useEffect(() => {
    async function fetchPortfolio() {
      const { data } = await supabase
        .from('portfolio')
        .select('*')
        .order('display_order')
      setPortfolio(data || [])
      setLoading(false)
    }
    fetchPortfolio()
  }, [])

  const filtered = filter === 'All' ? portfolio : portfolio.filter(p => p.category === filter)

  return (
    <div className="bg-bg min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <h1
              className="text-[clamp(32px,6vw,56px)] leading-tight mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              A propos de Centre Pub
            </h1>
            <p className="text-text-muted text-lg leading-relaxed mb-4">
              Depuis plus de 10 ans, Centre Pub accompagne les entreprises marocaines dans leur communication visuelle. Notre agence combine expertise technique et creativite pour livrer des supports print et digitaux de haute qualite.
            </p>
            <p className="text-text-muted text-lg leading-relaxed">
              De la conception a l'impression, nous gerons l'ensemble du processus pour vous offrir une experience fluide et des resultats qui depassent vos attentes.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '500+', label: 'Projets realises' },
              { value: '10+', label: "Annees d'experience" },
              { value: '200+', label: 'Clients fideles' },
              { value: '48h', label: 'Delai minimum' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div
                  className="text-3xl md:text-4xl font-medium mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {stat.value}
                </div>
                <div className="text-text-muted text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2
            className="text-[clamp(28px,5vw,48px)] leading-tight mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Nos realisations
          </h2>
          <p className="text-text-muted text-lg mb-8">
            Un apercu de nos projets recents en impression, design et communication digitale.
          </p>

          {/* Filter chips */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                  filter === cat
                    ? 'bg-accent-ink text-accent border-accent-ink'
                    : 'bg-bg text-text-muted border-border hover:border-accent-ink hover:text-text'
                }`}
              >
                {cat === 'All' ? 'Tous' : cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden">
                  <div className="skeleton aspect-[4/3]" />
                  <div className="p-4">
                    <div className="skeleton h-4 w-1/3 mb-2" />
                    <div className="skeleton h-5 w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-text-muted">Aucun projet dans cette categorie.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setLightbox(item)}
                  className="group cursor-pointer border border-border rounded-2xl overflow-hidden hover:border-accent-ink transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3
                      className="text-lg mt-1"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-4 right-4 text-white/70 hover:text-white"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={lightbox.image_url}
            alt={lightbox.title}
            className="max-w-full max-h-[85vh] object-contain rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
            <h3 className="text-white font-medium text-lg">{lightbox.title}</h3>
            <span className="text-text-muted text-sm">{lightbox.category}</span>
          </div>
        </div>
      )}
    </div>
  )
}
