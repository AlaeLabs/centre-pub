import { useState } from 'react'
import { Loader2, Save } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { validateMoroccanPhone } from '../../lib/supabaseClient'
import toast from 'react-hot-toast'

export default function ClientProfilePage() {
  const { profile, updateProfile } = useAuth()
  const [formData, setFormData] = useState({
    full_name: profile?.full_name || '', phone: profile?.phone || '',
    email: profile?.email || '', company_name: profile?.company_name || '',
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!formData.full_name.trim()) newErrors.full_name = 'Le nom est requis'
    if (formData.phone && !validateMoroccanPhone(formData.phone)) newErrors.phone = 'Numero invalide'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      const { error } = await updateProfile({ full_name: formData.full_name, phone: formData.phone, company_name: formData.company_name })
      if (error) throw error
      toast.success('Profil mis a jour !')
    } catch (err) { toast.error('Erreur lors de la mise a jour') }
    finally { setLoading(false) }
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-[28px] mb-6" style={{ fontFamily: 'var(--font-heading)' }}>Mon profil</h1>
        <form onSubmit={handleSubmit} className="border border-border rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet</label>
            <input type="text" value={formData.full_name} onChange={(e) => { setFormData(p => ({...p, full_name: e.target.value})); setErrors(p => ({...p, full_name: ''})) }}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.full_name ? 'border-red-400' : 'border-border'} focus:outline-none focus:border-accent-ink text-sm`} />
            {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" value={formData.email} disabled className="w-full px-4 py-2.5 rounded-xl border border-border bg-bg-alt text-text-muted text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Telephone</label>
            <input type="tel" value={formData.phone} onChange={(e) => { setFormData(p => ({...p, phone: e.target.value})); setErrors(p => ({...p, phone: ''})) }}
              className={`w-full px-4 py-2.5 rounded-xl border ${errors.phone ? 'border-red-400' : 'border-border'} focus:outline-none focus:border-accent-ink text-sm`} placeholder="+212 6XXXXXXXX" />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom de l'entreprise</label>
            <input type="text" value={formData.company_name} onChange={(e) => setFormData(p => ({...p, company_name: e.target.value}))}
              className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-sm" placeholder="Optionnel" />
          </div>
          <button type="submit" disabled={loading}
            className="flex items-center gap-2 bg-accent-ink text-accent px-6 py-2.5 rounded-full text-sm font-medium disabled:opacity-50 hover:bg-accent-ink/80 transition-colors">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Enregistrer
          </button>
        </form>
      </div>
    </DashboardLayout>
  )
}
