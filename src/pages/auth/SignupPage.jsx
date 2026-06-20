import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Eye, EyeOff, Loader2, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { validateMoroccanPhone, supabase } from '../../lib/supabaseClient'
import toast from 'react-hot-toast'

export default function SignupPage() {
  const [step, setStep] = useState(1)
  const [identifierType, setIdentifierType] = useState('email')
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [otpValues, setOtpValues] = useState(['', '', '', '', '', ''])
  const [otpError, setOtpError] = useState('')
  const [verifying, setVerifying] = useState(false)
  const [resendCooldown, setResendCooldown] = useState(0)
  const otpRefs = useRef([])
  const { signUpWithEmail, signUpWithPhone, verifyOtp } = useAuth()

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendCooldown])

  const validateForm = () => {
    const newErrors = {}
    if (!formData.fullName.trim()) newErrors.fullName = 'Le nom complet est requis'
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

  const handleSendOtp = async (e) => {
    e.preventDefault()
    if (!validateForm()) return
    setLoading(true)
    try {
      let result
      if (identifierType === 'email') {
        result = await signUpWithEmail(formData.email, formData.password, formData.fullName)
      } else {
        result = await signUpWithPhone(formData.phone, formData.password, formData.fullName)
      }
      if (result.error) {
        const msg = result.error.message.includes('already registered')
          ? 'Cet identifiant est deja utilise'
          : result.error.message
        toast.error(msg)
        setLoading(false)
        return
      }
      toast.success(identifierType === 'email'
        ? 'Code de verification envoye par email'
        : 'Code de verification envoye par SMS'
      )
      setStep(2)
      setResendCooldown(30)
      setTimeout(() => otpRefs.current[0]?.focus(), 100)
    } catch (err) {
      toast.error("Erreur lors de l'envoi du code")
    } finally {
      setLoading(false)
    }
  }

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return
    const newOtp = [...otpValues]
    newOtp[index] = value.slice(-1)
    setOtpValues(newOtp)
    setOtpError('')
    if (value && index < 5) otpRefs.current[index + 1]?.focus()
    if (newOtp.every(v => v !== '') && value) handleVerifyOtp(newOtp.join(''))
  }

  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      otpRefs.current[index - 1]?.focus()
    }
  }

  const handleOtpPaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (pasted.length === 6) {
      const newOtp = pasted.split('')
      setOtpValues(newOtp)
      otpRefs.current[5]?.focus()
      handleVerifyOtp(pasted)
    }
  }

  const handleVerifyOtp = async (token) => {
    setVerifying(true)
    setOtpError('')
    try {
      const { error } = await verifyOtp(
        identifierType === 'email' ? formData.email : null,
        identifierType === 'phone' ? formData.phone : null,
        token
      )
      if (error) {
        setOtpError('Code incorrect, reessayez')
        setOtpValues(['', '', '', '', '', ''])
        otpRefs.current[0]?.focus()
        return
      }
      toast.success('Compte active avec succes !')
    } catch (err) {
      setOtpError('Erreur de verification')
    } finally {
      setVerifying(false)
    }
  }

  const handleResendOtp = async () => {
    if (resendCooldown > 0) return
    setLoading(true)
    try {
      if (identifierType === 'email') {
        await supabase.auth.signInWithOtp({ email: formData.email })
      } else {
        await supabase.auth.signInWithOtp({ phone: formData.phone })
      }
      toast.success('Nouveau code envoye')
      setResendCooldown(30)
      setOtpValues(['', '', '', '', '', ''])
      otpRefs.current[0]?.focus()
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
            <span
              className="text-[26px] tracking-tight text-text"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Centre Pub<sup className="text-[10px]">(R)</sup>
            </span>
          </Link>
        </div>

        {step === 1 ? (
          <>
            <h1
              className="text-[28px] mb-1"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Creer un compte
            </h1>
            <p className="text-text-muted text-sm mb-8">
              Rejoignez Centre Pub en quelques secondes.
            </p>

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

            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => { setFormData(p => ({...p, fullName: e.target.value})); setErrors(p => ({...p, fullName: ''})) }}
                  className={`w-full px-4 py-3 rounded-xl border ${errors.fullName ? 'border-red-400' : 'border-border'} focus:outline-none focus:border-accent-ink transition-colors text-[15px]`}
                  placeholder="Nom complet"
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
              </div>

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
                  placeholder="Mot de passe (min 6 caracteres)"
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

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-accent-ink text-accent py-3 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-accent-ink/80 disabled:opacity-50 transition-colors"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>Creer mon compte <ArrowRight className="w-4 h-4" /></>
                )}
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="text-center mb-6">
              <div className="w-14 h-14 bg-bg-alt rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-7 h-7 text-text" />
              </div>
              <h1
                className="text-[28px] mb-1"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                Verification
              </h1>
              <p className="text-sm text-text-muted">
                Entrez le code a 6 chiffres envoye a<br />
                <span className="font-medium text-text">
                  {identifierType === 'email' ? formData.email : formData.phone}
                </span>
              </p>
            </div>

            <div className="flex justify-center gap-2 mb-4">
              {otpValues.map((val, i) => (
                <input
                  key={i}
                  ref={(el) => (otpRefs.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={val}
                  onChange={(e) => handleOtpChange(i, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(i, e)}
                  onPaste={handleOtpPaste}
                  disabled={verifying}
                  className={`otp-input ${otpError ? 'error' : ''} ${verifying ? 'opacity-50' : ''}`}
                />
              ))}
            </div>

            {otpError && <p className="text-red-500 text-sm text-center mb-4">{otpError}</p>}

            {verifying && (
              <div className="flex items-center justify-center gap-2 mb-4">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-sm text-text-muted">Verification...</span>
              </div>
            )}

            <div className="text-center">
              {resendCooldown > 0 ? (
                <p className="text-sm text-text-muted">Renvoyer le code dans {resendCooldown}s</p>
              ) : (
                <button onClick={handleResendOtp} disabled={loading} className="text-sm text-text font-medium hover:underline">
                  Renvoyer le code
                </button>
              )}
            </div>

            <button
              onClick={() => { setStep(1); setOtpValues(['', '', '', '', '', '']); setOtpError('') }}
              className="flex items-center gap-1 text-sm text-text-muted hover:text-text mt-4 mx-auto"
            >
              <ArrowLeft className="w-4 h-4" /> Modifier les informations
            </button>
          </>
        )}

        <p className="text-center text-sm text-text-muted mt-8">
          {step === 1 ? (
            <>Deja un compte ? <Link to="/login" className="text-text font-medium hover:underline">Se connecter</Link></>
          ) : null}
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
