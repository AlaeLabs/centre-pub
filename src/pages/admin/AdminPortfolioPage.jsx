import { useEffect, useState } from 'react'
import { Plus, Edit2, Trash2, Loader2, X, Upload } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import DashboardLayout from '../../components/layout/DashboardLayout'
import toast from 'react-hot-toast'

const CATEGORIES = ['Print', 'Digital', 'Corporate']

export default function AdminPortfolioPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [form, setForm] = useState({ title: '', category: 'Print', image_url: '', display_order: 0 })

  useEffect(() => { fetchItems() }, [])

  async function fetchItems() {
    const { data } = await supabase.from('portfolio').select('*').order('display_order')
    setItems(data || [])
    setLoading(false)
  }

  const openModal = (item = null) => {
    if (item) { setEditing(item); setForm({ title: item.title, category: item.category, image_url: item.image_url, display_order: item.display_order }) }
    else { setEditing(null); setForm({ title: '', category: 'Print', image_url: '', display_order: items.length }) }
    setShowModal(true)
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const fileName = `portfolio/${Date.now()}.${file.name.split('.').pop()}`
      const { error } = await supabase.storage.from('portfolio').upload(fileName, file)
      if (error) throw error
      const { data: urlData } = supabase.storage.from('portfolio').getPublicUrl(fileName)
      setForm(p => ({ ...p, image_url: urlData.publicUrl }))
      toast.success('Image uploadée')
    } catch (err) { toast.error("Erreur upload") }
    finally { setUploading(false) }
  }

  const handleSave = async () => {
    if (!form.title.trim() || !form.image_url.trim()) { toast.error('Titre et image requis'); return }
    setSaving(true)
    try {
      if (editing) { const { error } = await supabase.from('portfolio').update(form).eq('id', editing.id); if (error) throw error; toast.success('Mis a jour') }
      else { const { error } = await supabase.from('portfolio').insert(form); if (error) throw error; toast.success('Cree') }
      setShowModal(false); fetchItems()
    } catch (err) { toast.error('Erreur') }
    finally { setSaving(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm('Supprimer ?')) return
    const { error } = await supabase.from('portfolio').delete().eq('id', id)
    if (error) { toast.error('Erreur'); return }
    toast.success('Supprime'); fetchItems()
  }

  return (
    <DashboardLayout isAdmin>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-[28px]" style={{ fontFamily: 'var(--font-heading)' }}>Portfolio</h1>
          <button onClick={() => openModal()}
            className="flex items-center gap-2 bg-accent-ink text-accent px-4 py-2.5 rounded-full text-sm font-medium hover:bg-accent-ink/80 transition-colors">
            <Plus className="w-4 h-4" /> Ajouter
          </button>
        </div>

        {loading ? <div className="space-y-3">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-48 w-full rounded-lg" />)}</div> : items.length === 0 ? (
          <div className="border border-border rounded-xl p-12 text-center text-text-muted">Aucun element</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <div key={item.id} className="border border-border rounded-xl overflow-hidden group">
                <div className="aspect-[4/3] overflow-hidden"><img src={item.image_url} alt={item.title} className="w-full h-full object-cover" loading="lazy" /></div>
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">{item.title}</div>
                    <div className="text-xs text-text-muted">{item.category}</div>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openModal(item)} className="text-text-muted hover:text-text"><Edit2 className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(item.id)} className="text-text-muted hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/20 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
            <div className="bg-bg rounded-2xl shadow-xl w-full max-w-lg p-6 border border-border" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg" style={{ fontFamily: 'var(--font-heading)' }}>{editing ? 'Modifier' : 'Nouvel element'}</h2>
                <button onClick={() => setShowModal(false)} className="text-text-muted hover:text-text"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
                  <input type="text" value={form.title} onChange={e => setForm(p => ({...p, title: e.target.value}))}
                    className="w-full px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:border-accent-ink" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categorie</label>
                  <select value={form.category} onChange={e => setForm(p => ({...p, category: e.target.value}))}
                    className="w-full px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:border-accent-ink">
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                  <div className="flex gap-3">
                    <input type="text" value={form.image_url} onChange={e => setForm(p => ({...p, image_url: e.target.value}))}
                      className="flex-1 px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:border-accent-ink" placeholder="URL" />
                    <label className="flex items-center gap-2 px-4 py-2.5 bg-bg-alt border border-border rounded-xl text-sm font-medium cursor-pointer hover:bg-bg-alt">
                      <Upload className="w-4 h-4" /> {uploading ? '...' : 'Upload'}
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  </div>
                </div>
                {form.image_url && <img src={form.image_url} alt="Preview" className="w-full h-40 object-cover rounded-xl" />}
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
