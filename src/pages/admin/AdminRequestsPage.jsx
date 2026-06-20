import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, FileText } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import DashboardLayout from '../../components/layout/DashboardLayout'
import StatusBadge from '../../components/ui/StatusBadge'

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => {
    async function fetchRequests() {
      const { data } = await supabase.from('requests').select('*, services(name, category), profiles(full_name, email, phone)')
        .order('created_at', { ascending: false })
      setRequests(data || [])
      setLoading(false)
    }
    fetchRequests()
  }, [])

  const categories = ['all', ...new Set(requests.map(r => r.services?.category).filter(Boolean))]
  const filtered = requests.filter(req => {
    const ms = filterStatus === 'all' || req.status === filterStatus
    const mc = filterCategory === 'all' || req.services?.category === filterCategory
    const msearch = !search || req.reference_number?.toLowerCase().includes(search.toLowerCase()) || req.profiles?.full_name?.toLowerCase().includes(search.toLowerCase())
    return ms && mc && msearch
  })

  return (
    <DashboardLayout isAdmin>
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-[28px]" style={{ fontFamily: 'var(--font-heading)' }}>Gestion des demandes</h1>
          <p className="text-text-muted mt-1">{requests.length} demandes au total</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border focus:outline-none focus:border-accent-ink text-sm" />
          </div>
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:border-accent-ink">
            <option value="all">Tous les statuts</option>
            <option value="pending">En attente</option>
            <option value="in_progress">En cours</option>
            <option value="ready">Pret</option>
            <option value="delivered">Livre</option>
            <option value="cancelled">Annule</option>
          </select>
          <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:border-accent-ink">
            {categories.map(c => <option key={c} value={c}>{c === 'all' ? 'Toutes' : c}</option>)}
          </select>
        </div>

        {loading ? (
          <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton h-14 w-full rounded-lg" />)}</div>
        ) : filtered.length === 0 ? (
          <div className="border border-border rounded-xl p-12 text-center">
            <FileText className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-text-muted">Aucune demande trouvee</p>
          </div>
        ) : (
          <div className="border border-border rounded-xl overflow-hidden">
            <div className="hidden lg:block">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    {['Client', 'Service', 'Reference', 'Date', 'Statut', ''].map((h, i) => (
                      <th key={i} className="text-left text-xs font-medium text-text-muted uppercase tracking-wider px-5 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.map((req) => (
                    <tr key={req.id} className="hover:bg-bg-alt transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-bg-alt rounded-full flex items-center justify-center text-xs font-medium">
                            {(req.profiles?.full_name || 'U').charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="text-sm font-medium">{req.profiles?.full_name || '-'}</div>
                            <div className="text-xs text-text-muted">{req.profiles?.email || '-'}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-sm font-medium">{req.services?.name || '-'}</div>
                        <div className="text-xs text-text-muted">{req.services?.category}</div>
                      </td>
                      <td className="px-5 py-4 text-sm font-mono text-text-muted">{req.reference_number}</td>
                      <td className="px-5 py-4 text-sm text-text-muted">{new Date(req.created_at).toLocaleDateString('fr-FR')}</td>
                      <td className="px-5 py-4"><StatusBadge status={req.status} /></td>
                      <td className="px-5 py-4 text-right">
                        <Link to={`/admin/requests/${req.id}`} className="text-sm underline underline-offset-2 hover:opacity-60">Gerer</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="lg:hidden divide-y divide-gray-50">
              {filtered.map((req) => (
                <Link key={req.id} to={`/admin/requests/${req.id}`} className="block p-4 hover:bg-bg-alt">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{req.profiles?.full_name || '-'}</span>
                    <StatusBadge status={req.status} />
                  </div>
                  <div className="text-sm text-text-muted">{req.services?.name || '-'}</div>
                  <div className="text-xs text-text-muted mt-1 font-mono">{req.reference_number}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
