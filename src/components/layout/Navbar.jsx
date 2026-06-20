import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Sun, Moon } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button onClick={toggleTheme} aria-label="Toggle dark mode" className="p-2 rounded-full hover:bg-bg-alt transition-colors">
      {theme === 'light' ? <Moon size={18} className="text-text" /> : <Sun size={18} className="text-text" />}
    </button>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, profile, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  const dashboardLink = profile?.role === 'admin' ? '/admin' : '/dashboard'

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <span
              className="text-[21px] sm:text-[26px] tracking-tight text-text"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Centre Pub<sup className="text-[10px] sm:text-[12px]">(R)</sup>
            </span>
            <span className="text-[25px] sm:text-[30px] text-text select-none" style={{ letterSpacing: '-0.02em' }}>
              ✳︎
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-2 text-[23px] text-text">
            <Link to="/services" className="hover:opacity-60 transition-opacity">Services</Link>
            <span className="opacity-30">,</span>
            <Link to="/about" className="hover:opacity-60 transition-opacity">A propos</Link>
            <span className="opacity-30">,</span>
            {user ? (
              <Link to={dashboardLink} className="hover:opacity-60 transition-opacity">Dashboard</Link>
            ) : (
              <>
                <Link to="/login" className="hover:opacity-60 transition-opacity">Connexion</Link>
                <span className="opacity-30">,</span>
                <Link to="/signup" className="hover:opacity-60 transition-opacity">Inscription</Link>
              </>
            )}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            {user && (
              <button
                onClick={handleSignOut}
                className="text-[17px] text-text hover:opacity-60 transition-opacity underline underline-offset-2"
              >
                Deconnexion
              </button>
            )}
            <a
              href="https://wa.me/212600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[23px] text-text underline underline-offset-2 hover:opacity-60 transition-opacity"
            >
              Contactez-nous
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] z-50"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span
              className="w-6 h-[2px] bg-text transition-all duration-300"
              style={{ transform: mobileOpen ? 'rotate(45deg) translateY(7px)' : 'none' }}
            />
            <span
              className="w-6 h-[2px] bg-text transition-all duration-300"
              style={{ opacity: mobileOpen ? 0 : 1 }}
            />
            <span
              className="w-6 h-[2px] bg-text transition-all duration-300"
              style={{ transform: mobileOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-sm flex flex-col items-start justify-center px-8 gap-8 transition-opacity duration-300 md:hidden"
        style={{
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? 'auto' : 'none',
        }}
      >
        <Link
          to="/services"
          className="text-[32px] font-medium text-text hover:opacity-60 transition-opacity"
          onClick={() => setMobileOpen(false)}
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Services
        </Link>
        <Link
          to="/about"
          className="text-[32px] font-medium text-text hover:opacity-60 transition-opacity"
          onClick={() => setMobileOpen(false)}
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          A propos
        </Link>
        {user ? (
          <>
            <Link
              to={dashboardLink}
              className="text-[32px] font-medium text-text hover:opacity-60 transition-opacity"
              onClick={() => setMobileOpen(false)}
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Dashboard
            </Link>
            <button
              onClick={() => { handleSignOut(); setMobileOpen(false) }}
              className="text-[32px] font-medium text-text hover:opacity-60 transition-opacity text-left"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Deconnexion
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-[32px] font-medium text-text hover:opacity-60 transition-opacity"
              onClick={() => setMobileOpen(false)}
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Connexion
            </Link>
            <Link
              to="/signup"
              className="text-[32px] font-medium text-text underline underline-offset-2 hover:opacity-60 transition-opacity"
              onClick={() => setMobileOpen(false)}
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Inscription
            </Link>
          </>
        )}
        <a
          href="https://wa.me/212600000000"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[32px] font-medium text-text underline underline-offset-2 hover:opacity-60 transition-opacity"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Contactez-nous
        </a>
        <div className="mt-4">
          <ThemeToggle />
        </div>
      </div>
    </>
  )
}
