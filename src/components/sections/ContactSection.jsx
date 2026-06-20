export default function ContactSection() {
  return (
    <section id="contact" className="bg-bg-alt py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">Contact</div>
          <h2 className="text-[clamp(28px,5vw,48px)] leading-tight mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Demandez un devis gratuit
          </h2>
          <p className="text-text-muted text-lg">
            Décrivez votre projet et nous vous répondrons sous 24h.
          </p>
        </div>
        <form className="border border-border rounded-2xl p-6 md:p-8 bg-bg space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Merci ! Nous vous contacterons bientôt.') }}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Votre nom" required className="w-full px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-[15px] bg-bg text-text" />
            <input type="email" placeholder="Votre email" required className="w-full px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-[15px] bg-bg text-text" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="tel" placeholder="Téléphone" className="w-full px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-[15px] bg-bg text-text" />
            <select className="w-full px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-[15px] text-text-muted bg-bg">
              <option value="">Service intéressé</option>
              <option>Impression Offset</option>
              <option>Cartes de Visite</option>
              <option>Brochures & Catalogues</option>
              <option>Création de Logo</option>
              <option>Identité Visuelle</option>
              <option>Réseaux Sociaux</option>
              <option>Autre</option>
            </select>
          </div>
          <select className="w-full px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-[15px] text-text-muted bg-bg">
            <option value="">Budget estimé</option>
            <option>Moins de 1 000 DH</option>
            <option>1 000 - 5 000 DH</option>
            <option>5 000 - 15 000 DH</option>
            <option>Plus de 15 000 DH</option>
          </select>
          <textarea rows={4} placeholder="Décrivez votre projet..." className="w-full px-4 py-3 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-[15px] resize-none bg-bg text-text" />
          <button type="submit" className="w-full bg-accent-ink text-accent py-3 rounded-full font-medium hover:bg-accent-ink/80 transition-colors">
            Envoyer la demande
          </button>
        </form>
      </div>
    </section>
  )
}
