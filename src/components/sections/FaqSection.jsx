import { useState } from 'react'
import { FAQ } from '../../lib/data'

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <section id="faq" className="bg-bg py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="mb-12">
          <div className="text-xs font-medium text-text-muted uppercase tracking-wider mb-4">FAQ</div>
          <h2 className="text-[clamp(28px,5vw,48px)] leading-tight mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
            Questions fréquentes
          </h2>
        </div>
        <div className="space-y-0">
          {FAQ.map((item, i) => (
            <div key={i} className="border-b border-border">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between py-5 text-left"
              >
                <span className="text-[17px] font-medium pr-4" style={{ fontFamily: 'var(--font-heading)' }}>{item.q}</span>
                <span className="text-2xl text-text-muted flex-shrink-0">{openFaq === i ? '−' : '+'}</span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-40 pb-5' : 'max-h-0'}`}>
                <p className="text-text-muted leading-relaxed">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
