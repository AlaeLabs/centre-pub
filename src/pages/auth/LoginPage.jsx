import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { validateMoroccanPhone } from '../../lib/supabaseClient'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [identifierType, setIdentifierType] = useState('email')
  const [formData, setFormData] = useState({ email: '', phone: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const { signInWithEmail, signInWithPhone } = useAuth()
  const navigate = useNavigate()

  const validate = () => {
    const newErrors = {}
    if (identifierType === 'email') {
      if (!formData.email.trim()) newErrors.email = 'Email requis'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Adresse email invalide'
    } else {
      if (!formData.phone.trim()) newErrors.phone = 'Numero requis'
      else if (!validateMoroccanPhone(formData.phone)) newErrors.phone = 'Numero invalide — format: +212 6XXXXXXXX'
    }
    if (!formData.password) newErrors.password = 'Mot de passe requis'
    else if (formData.password.length < 6) newErrors.password = 'Minimum 6 caracteres'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      let result
      if (identifierType === 'email') {
        result = await signInWithEmail(formData.email, formData.password)
      } else {
        result = await signInWithPhone(formData.phone, formData.password)
      }
      if (result.error) {
        const msg = result.error.message.includes('Invalid login')
          ? 'Identifiants incorrects'
          : result.error.message
        toast.error(msg)
      } else {
        toast.success('Connexion reussie !')
      }
    } catch (err) {
      toast.error('Erreur de connexion')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-5">
      <div className="w-full max-w-[420px]">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2">
            <span
              className="text-[26px] tracking-tight text-text"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Centre Pub<sup className="text-[10px]">(R)</sup>
            </span>
          </Link>
        </div>

        <h1
          className="text-[28px] mb-1"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Se connecter
        </h1>
        <p className="text-text-muted text-sm mb-8">
          Bon retour parmi nous.
        </p>

        {/* Identifier type toggle */}
        <div className="flex bg-bg-alt rounded-full p-1 mb-6">
          <button
            onClick={() => setIdentifierType('email')}
            className={`flex-1 py-2 rounded-full text-sm font-medium transition-all ${
              identifierType === 'email' ? 'bg-bg text-text shadow-sm' : 'text-text-muted'
            }`}
          >
            Email
          </button>
          <button
            onClick={() => setIdentifierType('phone')}
            className={`flex-1 py-2 rounded-full text-sm font-medium transition-all ${
              identifierType === 'phone' ? 'bg-bg text-text shadow-sm' : 'text-text-muted'
            }`}
          >
            Telephone
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {identifierType === 'email' ? (
            <div>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => { setFormData(p => ({...p, email: e.target.value})); setErrors(p => ({...p, email: ''})) }}
                className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-400' : 'border-border'} focus:outline-none focus:border-accent-ink transition-colors text-[15px]`}
                placeholder="votre@email.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
          ) : (
            <div>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => { setFormData(p => ({...p, phone: e.target.value})); setErrors(p => ({...p, phone: ''})) }}
                className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-400' : 'border-border'} focus:outline-none focus:border-accent-ink transition-colors text-[15px]`}
                placeholder="+212 6XXXXXXXX"
              />
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>
          )}

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => { setFormData(p => ({...p, password: e.target.value})); setErrors(p => ({...p, password: ''})) }}
              className={`w-full px-4 py-3 pr-12 rounded-xl border ${errors.password ? 'border-red-400' : 'border-border'} focus:outline-none focus:border-accent-ink transition-colors text-[15px]`}
              placeholder="Mot de passe"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-gray-600"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}

          <div className="flex items-center justify-end">
            <Link to="/forgot-password" className="text-sm text-text-muted hover:text-text transition-colors">
              Mot de passe oublie ?
            </Link>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent-ink text-accent py-3 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-accent-ink/80 disabled:opacity-50 transition-colors"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Se connecter'}
          </button>
        </form>

        <p className="text-center text-sm text-text-muted mt-8">
          Pas encore de compte ?{' '}
          <Link to="/signup" className="text-text font-medium hover:underline">
            S'inscrire
          </Link>
        </p>

        <p className="text-center mt-6">
          <Link to="/" className="text-text-muted hover:text-text text-sm transition-colors">
            &larr; Retour a l'accueil
          </Link>
        </p>
      </div>
    </div>
  )
}
