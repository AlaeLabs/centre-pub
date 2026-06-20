import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2, XCircle } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAuth } from '../../context/AuthContext'
import DashboardLayout from '../../components/layout/DashboardLayout'
import StatusBadge from '../../components/ui/StatusBadge'
import toast from 'react-hot-toast'

export default function RequestDetailPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const [request, setRequest] = useState(null)
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(false)

  useEffect(() => {
    async function fetchRequest() {
      const { data } = await supabase.from('requests').select('*, services(name, category, description)')
        .eq('id', id).eq('user_id', user.id).single()
      setRequest(data)
      setLoading(false)
    }
    if (user && id) fetchRequest()
  }, [user, id])

  const handleCancel = async () => {
    if (!confirm('Etes-vous sur de vouloir annuler cette demande ?')) return
    setCancelling(true)
    try {
      const { error } = await supabase.from('requests').update({ status: 'cancelled' })
        .eq('id', id).eq('user_id', user.id).eq('status', 'pending')
      if (error) throw error
      toast.success('Demande annulee')
      setRequest(prev => ({ ...prev, status: 'cancelled' }))
    } catch (err) { toast.error("Erreur lors de l'annulation") }
    finally { setCancelling(false) }
  }

  if (loading) return <DashboardLayout><div className="flex items-center justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-text-muted" /></div></DashboardLayout>
  if (!request) return <DashboardLayout><div className="text-center py-20 text-text-muted">Demande introuvable</div></DashboardLayout>

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <Link to="/dashboard/history" className="text-sm text-text-muted hover:text-text flex items-center gap-1 mb-4">
          <ArrowLeft className="w-4 h-4" /> Retour a l'historique
        </Link>

        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-[28px]" style={{ fontFamily: 'var(--font-heading)' }}>{request.services?.name}</h1>
            <p className="text-sm text-text-muted font-mono mt-1">{request.reference_number}</p>
          </div>
          <StatusBadge status={request.status} size="md" />
        </div>

        <div className="space-y-6">
          {[
            { title: 'Service', content: (
              <div>
                <div className="font-medium">{request.services?.name}</div>
                <div className="text-sm text-text-muted mt-1">{request.services?.category}</div>
              </div>
            )},
            { title: 'Details du projet', content: (
              <div className="grid grid-cols-2 gap-4">
                {[['Quantite', request.quantity], ['Format', request.dimensions], ['Support', request.support_type === 'Papier' ? `Papier ${request.paper_type}` : `Digital (${request.digital_format})`], ['Urgence', request.urgency]].map(([l, v], i) => (
                  <div key={i}><span className="text-xs text-text-muted">{l}</span><div className="text-sm font-medium">{v}</div></div>
                ))}
              </div>
            )},
            { title: 'Date & Horaire', content: (
              <div className="grid grid-cols-2 gap-4">
                <div><span className="text-xs text-text-muted">Date souhaitee</span><div className="text-sm font-medium">{request.preferred_date ? new Date(request.preferred_date).toLocaleDateString('fr-FR') : '-'}</div></div>
                <div><span className="text-xs text-text-muted">Creneau</span><div className="text-sm font-medium">{request.preferred_time_slot || '-'}</div></div>
              </div>
            )},
          ].map((section, i) => (
            <div key={i} className="border border-border rounded-xl p-5">
              <h3 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">{section.title}</h3>
              {section.content}
            </div>
          ))}

          {request.notes && (
            <div className="border border-border rounded-xl p-5">
              <h3 className="text-xs font-medium text-text-muted uppercase tracking-wider mb-3">Notes</h3>
              <p className="text-sm">{request.notes}</p>
            </div>
          )}

          {request.status === 'pending' && (
            <button onClick={handleCancel} disabled={cancelling}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-medium disabled:opacity-50">
              {cancelling ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
              Annuler cette demande
            </button>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
