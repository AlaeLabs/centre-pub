import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Clock, AlertCircle, CheckCircle } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import DashboardLayout from '../../components/layout/DashboardLayout'
import StatusBadge from '../../components/ui/StatusBadge'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const COLORS = ['#000000', '#6B7280', '#22C55E', '#F59E0B', '#EF4444']

export default function AdminDashboard() {
  const [stats, setStats] = useState({ total: 0, pending: 0, in_progress: 0, ready: 0, delivered: 0, cancelled: 0 })
  const [categoryData, setCategoryData] = useState([])
  const [statusData, setStatusData] = useState([])
  const [recentRequests, setRecentRequests] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      const { data: requests } = await supabase.from('requests')
        .select('*, services(name, category), profiles(full_name, email)')
        .order('created_at', { ascending: false })
      if (requests) {
        const s = {
          total: requests.length,
          pending: requests.filter(r => r.status === 'pending').length,
          in_progress: requests.filter(r => r.status === 'in_progress').length,
          ready: requests.filter(r => r.status === 'ready').length,
          delivered: requests.filter(r => r.status === 'delivered').length,
          cancelled: requests.filter(r => r.status === 'cancelled').length,
        }
        setStats(s)
        const cats = {}
        requests.forEach(r => { const c = r.services?.category || 'Autre'; cats[c] = (cats[c] || 0) + 1 })
        setCategoryData(Object.entries(cats).map(([name, value]) => ({ name, value })))
        setStatusData([
          { name: 'En attente', value: s.pending }, { name: 'En cours', value: s.in_progress },
          { name: 'Pret', value: s.ready }, { name: 'Livre', value: s.delivered }, { name: 'Annule', value: s.cancelled },
        ].filter(d => d.value > 0))
        setRecentRequests(requests.slice(0, 5))
      }
      setLoading(false)
    }
    fetchData()
  }, [])

  return (
    <DashboardLayout isAdmin>
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-[28px]" style={{ fontFamily: 'var(--font-heading)' }}>Tableau de bord</h1>
          <p className="text-text-muted mt-1">Vue d'ensemble de l'activite</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: FileText, label: 'Total', value: stats.total },
            { icon: Clock, label: 'En attente', value: stats.pending },
            { icon: AlertCircle, label: 'En cours', value: stats.in_progress },
            { icon: CheckCircle, label: 'Prets / Livres', value: stats.ready + stats.delivered },
          ].map((stat, i) => (
            <div key={i} className="border border-border rounded-xl p-5">
              <stat.icon className="w-5 h-5 text-text-muted mb-3" />
              <div className="text-2xl font-medium" style={{ fontFamily: 'var(--font-heading)' }}>{stat.value}</div>
              <div className="text-sm text-text-muted">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="border border-border rounded-xl p-6">
            <h3 className="font-medium mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Repartition par statut</h3>
            {statusData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                    {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : <div className="h-[250px] flex items-center justify-center text-gray-300 text-sm">Aucune donnee</div>}
          </div>
          <div className="border border-border rounded-xl p-6">
            <h3 className="font-medium mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Demandes par categorie</h3>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#000" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : <div className="h-[250px] flex items-center justify-center text-gray-300 text-sm">Aucune donnee</div>}
          </div>
        </div>

        <div className="border border-border rounded-xl">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-medium" style={{ fontFamily: 'var(--font-heading)' }}>Demandes recentes</h3>
            <Link to="/admin/requests" className="text-sm text-text-muted hover:text-text underline underline-offset-2">Voir tout</Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentRequests.map((req) => (
              <Link key={req.id} to={`/admin/requests/${req.id}`} className="flex items-center justify-between p-4 hover:bg-bg-alt transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-bg-alt rounded-full flex items-center justify-center text-xs font-medium">
                    {(req.profiles?.full_name || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{req.profiles?.full_name || '-'}</div>
                    <div className="text-xs text-text-muted">{req.services?.name || '-'}</div>
                  </div>
                </div>
                <StatusBadge status={req.status} />
              </Link>
            ))}
            {recentRequests.length === 0 && <div className="p-8 text-center text-gray-300 text-sm">Aucune demande</div>}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
