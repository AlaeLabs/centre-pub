import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Loader2, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const { resetPassword } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Adresse email invalide')
      return
    }
    setLoading(true)
    setError('')
    try {
      const { error } = await resetPassword(email)
      if (error) toast.error(error.message)
      else setSent(true)
    } catch (err) {
      toast.error("Erreur lors de l'envoi")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-5">
      <div className="w-full max-w-[420px]">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2">
            <span className="text-[26px] tracking-tight text-text" style={{ fontFamily: 'var(--font-heading)' }}>
              Centre Pub<sup className="text-[10px]">(R)</sup>
            </span>
          </Link>
        </div>

        {sent ? (
          <div className="text-center">
            <div className="w-14 h-14 bg-bg-alt rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7 text-text" />
            </div>
            <h1 className="text-[28px] mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Email envoye</h1>
            <p className="text-sm text-text-muted mb-6">
              Verifiez votre boite de reception et cliquez sur le lien pour reinitialiser votre mot de passe.
            </p>
            <Link to="/login" className="text-sm font-medium hover:underline">
              &larr; Retour a la connexion
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-[28px] mb-1" style={{ fontFamily: 'var(--font-heading)' }}>Mot de passe oublie</h1>
            <p className="text-sm text-text-muted mb-8">
              Entrez votre email et nous vous enverrons un lien de reinitialisation.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError('') }}
                  className={`w-full px-4 py-3 rounded-xl border ${error ? 'border-red-400' : 'border-border'} focus:outline-none focus:border-accent-ink transition-colors text-[15px]`}
                  placeholder="votre@email.com"
                />
                {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-accent-ink text-accent py-3 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-accent-ink/80 disabled:opacity-50 transition-colors"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Envoyer le lien'}
              </button>
            </form>
          </>
        )}

        <p className="text-center mt-8">
          <Link to="/login" className="text-text-muted hover:text-text text-sm transition-colors">
            &larr; Retour a la connexion
          </Link>
        </p>
      </div>
    </div>
  )
}
