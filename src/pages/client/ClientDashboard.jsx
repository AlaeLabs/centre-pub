import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PlusCircle, FileText, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useAuth } from '../../context/AuthContext'
import DashboardLayout from '../../components/layout/DashboardLayout'
import StatusBadge from '../../components/ui/StatusBadge'

export default function ClientDashboard() {
  const { user, profile } = useAuth()
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchRequests() {
      const { data } = await supabase
        .from('requests')
        .select('*, services(name, category)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(10)
      setRequests(data || [])
      setLoading(false)
    }
    if (user) fetchRequests()
  }, [user])

  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === 'pending').length,
    in_progress: requests.filter(r => r.status === 'in_progress').length,
    ready: requests.filter(r => r.status === 'ready' || r.status === 'delivered').length,
  }

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-[28px]" style={{ fontFamily: 'var(--font-heading)' }}>
            Bonjour, {profile?.full_name?.split(' ')[0] || 'Client'}
          </h1>
          <p className="text-text-muted mt-1">Voici un apercu de vos demandes</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: FileText, label: 'Total', value: stats.total, color: 'text-text' },
            { icon: Clock, label: 'En attente', value: stats.pending, color: 'text-yellow-600' },
            { icon: AlertCircle, label: 'En cours', value: stats.in_progress, color: 'text-blue-600' },
            { icon: CheckCircle, label: 'Prets', value: stats.ready, color: 'text-green-600' },
          ].map((stat, i) => (
            <div key={i} className="border border-border rounded-xl p-5">
              <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
              <div className="text-2xl font-medium" style={{ fontFamily: 'var(--font-heading)' }}>{stat.value}</div>
              <div className="text-sm text-text-muted">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Quick action */}
        <Link
          to="/dashboard/new-request"
          className="inline-flex items-center gap-2 bg-accent-ink text-accent px-6 py-3 rounded-full font-medium hover:bg-accent-ink/80 transition-colors mb-8"
        >
          <PlusCircle className="w-5 h-5" />
          Nouvelle demande
        </Link>

        {/* Recent requests */}
        <div className="border border-border rounded-xl">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-medium" style={{ fontFamily: 'var(--font-heading)' }}>Activite recente</h2>
            <Link to="/dashboard/history" className="text-sm text-text-muted hover:text-text transition-colors underline underline-offset-2">
              Voir tout
            </Link>
          </div>

          {loading ? (
            <div className="p-5 space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="skeleton h-14 w-full rounded-lg" />
              ))}
            </div>
          ) : requests.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="w-10 h-10 text-gray-200 mx-auto mb-3" />
              <p className="text-text-muted mb-2">Aucune demande pour le moment</p>
              <Link to="/dashboard/new-request" className="text-sm text-text font-medium hover:underline">
                Creer votre premiere demande
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {requests.slice(0, 5).map((req) => (
                <Link
                  key={req.id}
                  to={`/dashboard/history/${req.id}`}
                  className="flex items-center justify-between p-4 hover:bg-bg-alt transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 bg-bg-alt rounded-full flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-text-muted" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium truncate">{req.services?.name || 'Service'}</div>
                      <div className="text-xs text-text-muted">
                        {req.reference_number} &middot; {new Date(req.created_at).toLocaleDateString('fr-FR')}
                      </div>
                    </div>
                  </div>
                  <StatusBadge status={req.status} />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
