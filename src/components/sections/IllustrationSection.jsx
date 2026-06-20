export default function IllustrationSection({ image, alt, title, text, reverse = false, bg = 'bg-bg-alt' }) {
  return (
    <section className={`${bg} overflow-hidden`}>
      <div className={`max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${reverse ? 'direction-rtl' : ''}`}>
        <div className={`${reverse ? 'md:order-2' : ''}`}>
          <h2 className="text-[clamp(28px,5vw,48px)] leading-tight mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            {title}
          </h2>
          <p className="text-text-muted text-lg leading-relaxed">
            {text}
          </p>
        </div>
        <div className={`relative ${reverse ? 'md:order-1' : ''}`}>
          <img src={image} alt={alt} className="w-full h-auto rounded-3xl" />
        </div>
      </div>
    </section>
  )
}
