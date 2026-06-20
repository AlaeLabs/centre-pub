import { useState } from 'react'
import { Menu } from 'lucide-react'
import Sidebar from './Sidebar'

export default function DashboardLayout({ children, isAdmin = false }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-bg-alt">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className={`fixed inset-y-0 left-0 z-50 transform transition-transform lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar isAdmin={isAdmin} />
      </div>

      <div className="flex-1 flex flex-col min-w-0">
        <div className="lg:hidden flex items-center p-4 bg-bg border-b border-gray-100">
          <button onClick={() => setSidebarOpen(true)} className="text-gray-600 hover:text-text">
            <Menu className="w-6 h-6" />
          </button>
          <span
            className="ml-3 text-[18px] tracking-tight text-text"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Centre Pub
          </span>
        </div>

        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
