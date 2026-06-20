import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { Component } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'

import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/ui/WhatsAppButton'

import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import LoginPage from './pages/auth/LoginPage'
import SignupPage from './pages/auth/SignupPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'

import ClientDashboard from './pages/client/ClientDashboard'
import NewRequestPage from './pages/client/NewRequestPage'
import RequestHistoryPage from './pages/client/RequestHistoryPage'
import RequestDetailPage from './pages/client/RequestDetailPage'
import ClientProfilePage from './pages/client/ClientProfilePage'

import AdminDashboard from './pages/admin/AdminDashboard'
import AdminRequestsPage from './pages/admin/AdminRequestsPage'
import AdminRequestDetailPage from './pages/admin/AdminRequestDetailPage'
import AdminServicesPage from './pages/admin/AdminServicesPage'
import AdminPortfolioPage from './pages/admin/AdminPortfolioPage'

import LoadingSpinner from './components/ui/LoadingSpinner'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 40, fontFamily: 'sans-serif', maxWidth: 600, margin: '80px auto', textAlign: 'center' }}>
          <h1 style={{ fontSize: 24, marginBottom: 12 }}>Quelque chose s'est mal passe</h1>
          <p style={{ color: '#666', marginBottom: 20 }}>{this.state.error?.message || 'Erreur inconnue'}</p>
          <button onClick={() => { this.setState({ hasError: false }); window.location.href = '/' }}
            style={{ padding: '10px 24px', borderRadius: 12, border: 'none', background: '#000', color: '#FFD400', cursor: 'pointer', fontSize: 14 }}>
            Retour a l'accueil
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

function ProtectedRoute({ children, requiredRole }) {
  const { user, profile, loading } = useAuth()
  if (loading) return <LoadingSpinner fullScreen />
  if (!user) return <Navigate to="/login" replace />
  if (requiredRole && profile?.role !== requiredRole) {
    return <Navigate to={profile?.role === 'admin' ? '/admin' : '/dashboard'} replace />
  }
  return children
}

function PublicRoute({ children }) {
  const { user, profile, loading } = useAuth()
  if (loading) return <LoadingSpinner fullScreen />
  if (user && profile) {
    return <Navigate to={profile.role === 'admin' ? '/admin' : '/dashboard'} replace />
  }
  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<><Navbar /><HomePage /><Footer /></>} />
      <Route path="/about" element={<><Navbar /><AboutPage /><Footer /></>} />
      <Route path="/services" element={<><Navbar /><ServicesPage /><Footer /></>} />
      <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
      <Route path="/signup" element={<PublicRoute><SignupPage /></PublicRoute>} />
      <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />

      <Route path="/dashboard" element={<ProtectedRoute requiredRole="client"><ClientDashboard /></ProtectedRoute>} />
      <Route path="/dashboard/new-request" element={<ProtectedRoute requiredRole="client"><NewRequestPage /></ProtectedRoute>} />
      <Route path="/dashboard/new-request/:serviceId" element={<ProtectedRoute requiredRole="client"><NewRequestPage /></ProtectedRoute>} />
      <Route path="/dashboard/history" element={<ProtectedRoute requiredRole="client"><RequestHistoryPage /></ProtectedRoute>} />
      <Route path="/dashboard/history/:id" element={<ProtectedRoute requiredRole="client"><RequestDetailPage /></ProtectedRoute>} />
      <Route path="/dashboard/profile" element={<ProtectedRoute requiredRole="client"><ClientProfilePage /></ProtectedRoute>} />

      <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/requests" element={<ProtectedRoute requiredRole="admin"><AdminRequestsPage /></ProtectedRoute>} />
      <Route path="/admin/requests/:id" element={<ProtectedRoute requiredRole="admin"><AdminRequestDetailPage /></ProtectedRoute>} />
      <Route path="/admin/services" element={<ProtectedRoute requiredRole="admin"><AdminServicesPage /></ProtectedRoute>} />
      <Route path="/admin/portfolio" element={<ProtectedRoute requiredRole="admin"><AdminPortfolioPage /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
    <BrowserRouter>
      <ThemeProvider>
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-bg text-text">
          <AppRoutes />
          <WhatsAppButton />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#000',
                color: '#fff',
                borderRadius: '9999px',
                fontSize: '14px',
              },
              success: { iconTheme: { primary: '#22C55E', secondary: '#fff' } },
              error: { iconTheme: { primary: '#EF4444', secondary: '#fff' } },
            }}
          />
        </div>
      </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
    </ErrorBoundary>
  )
}
