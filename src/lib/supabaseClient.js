import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Missing Supabase environment variables. Check .env file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Helper: generate reference number for requests
export function generateReferenceNumber() {
  const prefix = 'CP'
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `${prefix}-${timestamp}-${random}`
}

// Moroccan phone validation: +212 6XX-XXXXXX or +212 7XX-XXXXXX
export function validateMoroccanPhone(phone) {
  const cleaned = phone.replace(/[\s\-().]/g, '')
  return /^\+212[67]\d{8}$/.test(cleaned)
}

// Format Moroccan phone for display
export function formatMoroccanPhone(phone) {
  const cleaned = phone.replace(/[\s\-().]/g, '')
  if (cleaned.startsWith('+212')) {
    const local = cleaned.slice(4)
    return `+212 ${local.slice(0, 3)}-${local.slice(3)}`
  }
  return phone
}

// Status helpers
export const STATUS_CONFIG = {
  pending: { label: 'En attente', color: 'bg-yellow-100 text-yellow-800', dot: 'bg-yellow-500' },
  in_progress: { label: 'En cours', color: 'bg-blue-100 text-blue-800', dot: 'bg-blue-500' },
  ready: { label: 'Pret', color: 'bg-green-100 text-green-800', dot: 'bg-green-500' },
  delivered: { label: 'Livre', color: 'bg-emerald-100 text-emerald-800', dot: 'bg-emerald-500' },
  cancelled: { label: 'Annule', color: 'bg-red-100 text-red-800', dot: 'bg-red-500' },
}
