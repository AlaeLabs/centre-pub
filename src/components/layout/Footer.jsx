import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-bg border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[21px] tracking-tight text-text" style={{ fontFamily: 'var(--font-heading)' }}>
                Centre Pub<sup className="text-[10px]">(R)</sup>
              </span>
              <span className="text-[20px] text-text select-none">✳︎</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed max-w-sm mb-4">
              Votre partenaire de confiance pour l'impression, la mise en page digitale et la communication visuelle au Maroc.
            </p>
            <p className="text-text-muted text-sm">Casablanca, Maroc</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-text mb-4 uppercase tracking-wider" style={{ fontFamily: 'var(--font-heading)' }}>Navigation</h3>
            <div className="space-y-2">
              {[
                { to: '/', label: 'Accueil' },
                { to: '/services', label: 'Services' },
                { to: '/about', label: 'À propos' },
                { to: '/login', label: 'Connexion' },
                { to: '/signup', label: 'Inscription' },
              ].map((link) => (
                <Link key={link.to} to={link.to} className="block text-text-muted hover:text-text text-sm transition-colors">{link.label}</Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-text mb-4 uppercase tracking-wider" style={{ fontFamily: 'var(--font-heading)' }}>Contact</h3>
            <div className="space-y-2 text-sm text-text-muted">
              <a href="tel:+212600000000" className="block hover:text-text transition-colors">+212 6 00 00 00 00</a>
              <a href="mailto:contact@centrepub.ma" className="block hover:text-text transition-colors">contact@centrepub.ma</a>
              <a href="https://wa.me/212600000000" target="_blank" rel="noopener noreferrer" className="block hover:text-text transition-colors">WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-100 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-sm">&copy; {new Date().getFullYear()} Centre Pub. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
