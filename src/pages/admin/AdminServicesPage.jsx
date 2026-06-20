import { useEffect, useState } from 'react'
import { Plus, Edit2, Trash2, Loader2, X } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import DashboardLayout from '../../components/layout/DashboardLayout'
import toast from 'react-hot-toast'

const CATEGORIES = ['Impression', 'Mise en page', 'Digital', 'Corporate']

export default function AdminServicesPage() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ name: '', description: '', category: 'Impression', turnaround_days: 5, price_display: 'Sur devis', is_active: true })

  useEffect(() => { fetchServices() }, [])

  async function fetchServices() {
    const { data } = await supabase.from('services').select('*').order('category').order('name')
    setServices(data || [])
    setLoading(false)
  }

  const openModal = (service = null) => {
    if (service) {
      setEditing(service)
      setForm({ name: service.name, description: service.description, category: service.category, turnaround_days: service.turnaround_days, price_display: service.price_display, is_active: service.is_active })
    } else {
      setEditing(null)
      setForm({ name: '', description: '', category: 'Impression', turnaround_days: 5, price_display: 'Sur devis', is_active: true })
    }
    setShowModal(true)
  }

  const handleSave = async () => {
    if (!form.name.trim()) { toast.error('Le nom est requis'); return }
    setSaving(true)
    try {
      if (editing) {
        const { error } = await supabase.from('services').update(form).eq('id', editing.id)
        if (error) throw error
        toast.success('Service mis a jour')
      } else {
        const { error } = await supabase.from('services').insert(form)
        if (error) throw error
        toast.success('Service cree')
      }
      setShowModal(false)
      fetchServices()
    } catch (err) { toast.error('Erreur') }
    finally { setSaving(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Supprimer ?')) return
    const { error } = await supabase.from('services').delete().eq('id', id)
    if (error) { toast.error('Erreur'); return }
    toast.success('Supprime')
    fetchServices()
  }

  const toggleActive = async (svc) => {
    await supabase.from('services').update({ is_active: !svc.is_active }).eq('id', svc.id)
    fetchServices()
  }

  return (
    <DashboardLayout isAdmin>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-[28px]" style={{ fontFamily: 'var(--font-heading)' }}>Services</h1>
          <button onClick={() => openModal()}
            className="flex items-center gap-2 bg-accent-ink text-accent px-4 py-2.5 rounded-full text-sm font-medium hover:bg-accent-ink/80 transition-colors">
            <Plus className="w-4 h-4" /> Ajouter
          </button>
        </div>

        {loading ? <div className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="skeleton h-14 w-full rounded-lg" />)}</div> : (
          <div className="border border-border rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Nom', 'Categorie', 'Delai', 'Prix', 'Statut', ''].map((h, i) => (
                    <th key={i} className="text-left text-xs font-medium text-text-muted uppercase tracking-wider px-5 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {services.map((svc) => (
                  <tr key={svc.id} className="hover:bg-bg-alt">
                    <td className="px-5 py-4"><div className="text-sm font-medium">{svc.name}</div><div className="text-xs text-text-muted truncate max-w-[200px]">{svc.description}</div></td>
                    <td className="px-5 py-4 text-sm text-text-muted">{svc.category}</td>
                    <td className="px-5 py-4 text-sm text-text-muted">{svc.turnaround_days}j</td>
                    <td className="px-5 py-4 text-sm text-text-muted">{svc.price_display}</td>
                    <td className="px-5 py-4">
                      <button onClick={() => toggleActive(svc)} className={`text-xs font-medium px-2.5 py-1 rounded-full ${svc.is_active ? 'bg-green-50 text-green-700' : 'bg-bg-alt text-text-muted'}`}>
                        {svc.is_active ? 'Actif' : 'Inactif'}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-right flex items-center justify-end gap-2">
                      <button onClick={() => openModal(svc)} className="text-text-muted hover:text-text"><Edit2 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(svc.id)} className="text-text-muted hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/20 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
            <div className="bg-bg rounded-2xl shadow-xl w-full max-w-lg p-6 border border-border" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg" style={{ fontFamily: 'var(--font-heading)' }}>{editing ? 'Modifier' : 'Nouveau service'}</h2>
                <button onClick={() => setShowModal(false)} className="text-text-muted hover:text-text"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                  <input type="text" value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))}
                    className="w-full px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:border-accent-ink" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea value={form.description} onChange={e => setForm(p => ({...p, description: e.target.value}))} rows={3}
                    className="w-full px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:border-accent-ink resize-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Categorie</label>
                    <select value={form.category} onChange={e => setForm(p => ({...p, category: e.target.value}))}
                      className="w-full px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:border-accent-ink">
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Delai (jours)</label>
                    <input type="number" min="1" value={form.turnaround_days} onChange={e => setForm(p => ({...p, turnaround_days: Number(e.target.value)}))}
                      className="w-full px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:border-accent-ink" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prix affiche</label>
                  <input type="text" value={form.price_display} onChange={e => setForm(p => ({...p, price_display: e.target.value}))}
                    className="w-full px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:border-accent-ink" placeholder="Sur devis" />
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" checked={form.is_active} onChange={e => setForm(p => ({...p, is_active: e.target.checked}))} className="rounded" />
                  <label className="text-sm text-gray-700">Actif</label>
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button onClick={() => setShowModal(false)} className="px-4 py-2.5 text-sm text-text-muted hover:bg-bg-alt rounded-full">Annuler</button>
                <button onClick={handleSave} disabled={saving}
                  className="flex items-center gap-2 bg-accent-ink text-accent px-5 py-2.5 rounded-full text-sm font-medium disabled:opacity-50 hover:bg-accent-ink/80 transition-colors">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editing ? 'Enregistrer' : 'Creer'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
