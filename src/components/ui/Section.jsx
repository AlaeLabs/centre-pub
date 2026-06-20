export default function Section({ id, bg = 'bg-bg', className = '', children }) {
  return (
    <section id={id} className={`${bg} py-20 md:py-32 ${className}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {children}
      </div>
    </section>
  )
}
