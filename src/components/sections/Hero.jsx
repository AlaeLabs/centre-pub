import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import heroImg from '../../assets/illustrations/illustration-people-group-lineart.png'
import doodleBlobBg from '../../assets/doodles/doodle-blob-bg.svg'
import Button from '../ui/Button'

export default function Hero() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const copyEmail = () => navigator.clipboard.writeText('contact@centrepub.ma')

  const pillActions = [
    { label: 'Demander un devis', action: () => navigate(user ? '/dashboard/new-request' : '/signup'), primary: true },
    { label: 'Voir nos services', action: () => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) },
    { label: 'Parlez-nous de votre projet', action: () => navigate('/signup') },
    { label: 'Découvrir Centre Pub', action: () => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }) },
  ]

  return (
    <section className="bg-accent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-10 py-24 md:py-32 grid grid-cols-1 md:grid-cols-2 gap-10 items-center min-h-[80vh]">
        <div>
          <h1 className="text-[clamp(32px,5vw,56px)] leading-tight mb-6 text-accent-ink" style={{ fontFamily: 'var(--font-heading)' }}>
            Bonjour, bienvenue chez Centre Pub
          </h1>
          <p className="text-[clamp(16px,2.5vw,20px)] text-accent-ink/70 mb-8 max-w-lg" style={{ fontFamily: 'var(--font-body)' }}>
            Votre agence de publication & impression au Maroc. De la création graphique à l'impression finale, on gère tout pour vous.
          </p>
          <div className="flex flex-wrap gap-3">
            {pillActions.map((btn, i) => (
              <Button key={i} variant={btn.primary ? 'primary' : 'secondary'} onClick={btn.action}>
                {btn.label}
              </Button>
            ))}
            <button onClick={copyEmail} className="pill-btn inline-flex items-center justify-center bg-transparent border border-accent-ink/30 rounded-full text-[14px] sm:text-[15px] px-5 sm:px-6 py-2.5 gap-2 text-accent-ink hover:bg-accent-ink hover:text-accent transition-colors">
              <span>Contact: <span className="underline underline-offset-1">contact@centrepub.ma</span></span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            </button>
          </div>
        </div>
        <div className="relative flex justify-center items-end md:items-center">
          <img src={doodleBlobBg} alt="" className="absolute w-[120%] h-[120%] opacity-20 text-accent-ink pointer-events-none" style={{ top: '-10%', left: '-10%' }} />
          <img src={heroImg} alt="Centre Pub — équipe" className="relative w-full max-w-[500px] h-auto" />
        </div>
      </div>
    </section>
  )
}
