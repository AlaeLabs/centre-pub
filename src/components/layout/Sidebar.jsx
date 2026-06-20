import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, FileText, PlusCircle, User, Briefcase, Image, ChevronLeft } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const clientLinks = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Tableau de bord', end: true },
  { to: '/dashboard/new-request', icon: PlusCircle, label: 'Nouvelle demande' },
  { to: '/dashboard/history', icon: FileText, label: 'Historique' },
  { to: '/dashboard/profile', icon: User, label: 'Profil' },
]

const adminLinks = [
  { to: '/admin', icon: LayoutDashboard, label: 'Tableau de bord', end: true },
  { to: '/admin/requests', icon: FileText, label: 'Demandes' },
  { to: '/admin/services', icon: Briefcase, label: 'Services' },
  { to: '/admin/portfolio', icon: Image, label: 'Portfolio' },
]

export default function Sidebar({ isAdmin = false }) {
  const { signOut } = useAuth()
  const navigate = useNavigate()
  const links = isAdmin ? adminLinks : clientLinks

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  return (
    <aside className="w-64 bg-bg border-r border-gray-100 min-h-screen flex flex-col">
      <div className="p-5 border-b border-gray-100">
        <NavLink to={isAdmin ? '/admin' : '/dashboard'} className="flex items-center gap-3">
          <span
            className="text-[21px] tracking-tight text-text"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Centre Pub
          </span>
        </NavLink>
        <div className="text-xs text-text-muted mt-1">{isAdmin ? 'Admin' : 'Espace client'}</div>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-accent-ink text-accent'
                  : 'text-text-muted hover:bg-bg-alt hover:text-text'
              }`
            }
          >
            <link.icon className="w-5 h-5" />
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-gray-100">
        <NavLink
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-text-muted hover:bg-bg-alt hover:text-text w-full transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Retour au site
        </NavLink>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-text-muted hover:bg-bg-alt hover:text-text w-full transition-colors mt-1"
        >
          Deconnexion
        </button>
      </div>
    </aside>
  )
}
