import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Loader2, Save } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import DashboardLayout from '../../components/layout/DashboardLayout'
import StatusBadge from '../../components/ui/StatusBadge'
import toast from 'react-hot-toast'

const STATUS_OPTIONS = [
  { value: 'pending', label: 'En attente' }, { value: 'in_progress', label: 'En cours' },
  { value: 'ready', label: 'Pret' }, { value: 'delivered', label: 'Livre' }, { value: 'cancelled', label: 'Annule' },
]

export default function AdminRequestDetailPage() {
  const { id } = useParams()
  const [request, setRequest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState('')
  const [adminNotes, setAdminNotes] = useState('')

  useEffect(() => {
    async function fetchRequest() {
      const { data } = await supabase.from('requests').select('*, services(name, category, description), profiles(full_name, email, phone, company_name)')
        .eq('id', id).single()
      if (data) { setRequest(data); setStatus(data.status); setAdminNotes(data.admin_notes || '') }
      setLoading(false)
    }
    if (id) fetchRequest()
  }, [id])

  const handleSave = async () => {
    setSaving(true)
    try {
      const { error } = await supabase.from('requests').update({ status, admin_notes: adminNotes }).eq('id', id)
      if (error) throw error
      setRequest(prev => ({ ...prev, status, admin_notes: adminNotes }))
      toast.success('Demande mise a jour')
    } catch (err) { toast.error('Erreur') }
    finally { setSaving(false) }
  }

  if (loading) return <DashboardLayout isAdmin><div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-text-muted" /></div></DashboardLayout>
  if (!request) return <DashboardLayout isAdmin><div className="text-center py-20 text-text-muted">Introuvable</div></DashboardLayout>

  return (
    <DashboardLayout isAdmin>
      <div className="max-w-4xl mx-auto">
        <Link to="/admin/requests" className="text-sm text-text-muted hover:text-text flex items-center gap-1 mb-4">
          <ArrowLeft className="w-4 h-4" /> Retour
        </Link>
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-[28px]" style={{ fontFamily: 'var(--font-heading)' }}>{request.services?.name}</h1>
            <p className="text-sm text-text-muted font-mono mt-1">{request.reference_number}</p>
          </div>
          <StatusBadge status={request.status} size="md" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="border border-border rounded-xl p-5">
              <h3 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">Details</h3>
              <div className="grid grid-cols-2 gap-4">
                {[['Quantite', request.quantity], ['Format', request.dimensions], ['Support', request.support_type === 'Papier' ? `Papier ${request.paper_type}` : `Digital (${request.digital_format})`], ['Urgence', request.urgency]].map(([l, v], i) => (
                  <div key={i}><span className="text-xs text-text-muted">{l}</span><div className="text-sm font-medium">{v}</div></div>
                ))}
              </div>
              {request.notes && <div className="mt-4 pt-4 border-t border-gray-100"><span className="text-xs text-text-muted">Notes client</span><p className="text-sm mt-1">{request.notes}</p></div>}
            </div>
            <div className="border border-border rounded-xl p-5">
              <h3 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">Date</h3>
              <div className="grid grid-cols-2 gap-4">
                <div><span className="text-xs text-text-muted">Date souhaitee</span><div className="text-sm font-medium">{request.preferred_date ? new Date(request.preferred_date).toLocaleDateString('fr-FR') : '-'}</div></div>
                <div><span className="text-xs text-text-muted">Creneau</span><div className="text-sm font-medium">{request.preferred_time_slot || '-'}</div></div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="border border-border rounded-xl p-5">
              <h3 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">Client</h3>
              <div className="space-y-3 text-sm">
                <div><span className="text-text-muted text-xs">Nom</span><div className="font-medium">{request.profiles?.full_name || '-'}</div></div>
                <div><span className="text-text-muted text-xs">Email</span><div>{request.profiles?.email || '-'}</div></div>
                <div><span className="text-text-muted text-xs">Telephone</span><div>{request.profiles?.phone || '-'}</div></div>
              </div>
            </div>
            <div className="border border-border rounded-xl p-5">
              <h3 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">Statut</h3>
              <select value={status} onChange={(e) => setStatus(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:border-accent-ink mb-4">
                {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <h3 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">Notes internes</h3>
              <textarea value={adminNotes} onChange={(e) => setAdminNotes(e.target.value)} rows={4}
                className="w-full px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:border-accent-ink resize-none mb-4" placeholder="Notes internes..." />
              <button onClick={handleSave} disabled={saving}
                className="w-full flex items-center justify-center gap-2 bg-accent-ink text-accent py-2.5 rounded-full text-sm font-medium disabled:opacity-50 hover:bg-accent-ink/80 transition-colors">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
