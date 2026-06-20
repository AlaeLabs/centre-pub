import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const isConfigured =
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes('your-project') &&
  !supabaseAnonKey.includes('your-anon-key')

if (!isConfigured) {
  console.warn(
    '⚠ Mode démo — Supabase non configuré. Utilisez localStorage pour la démo. Mettez à jour .env avec de vraies credentials pour activer l\'auth.'
  )
}

// --- Demo mode: localStorage-backed mock Supabase ---
function demoGetUsers() {
  try { return JSON.parse(localStorage.getItem('centrepub-users') || '[]') } catch { return [] }
}
function demoSaveUsers(users) {
  localStorage.setItem('centrepub-users', JSON.stringify(users))
}
function demoGetSession() {
  try {
    const raw = localStorage.getItem('centrepub-session')
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || !parsed.id) { localStorage.removeItem('centrepub-session'); return null }
    return parsed
  } catch { localStorage.removeItem('centrepub-session'); return null }
}
function demoSetSession(user) {
  if (user) localStorage.setItem('centrepub-session', JSON.stringify(user))
  else localStorage.removeItem('centrepub-session')
}
function demoNotify(event, user) {
  // notify any onAuthStateChange listeners
  if (demoAuthListeners.length) {
    demoAuthListeners.forEach(fn => fn(event, user ? { user } : null))
  }
}
const demoAuthListeners = []

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : {
      auth: {
        getSession: async () => {
          const user = demoGetSession()
          const session = user ? { user, access_token: 'demo-token' } : null
          return { data: { session } }
        },
        onAuthStateChange: (callback) => {
          demoAuthListeners.push(callback)
          return { data: { subscription: { unsubscribe: () => {
            const i = demoAuthListeners.indexOf(callback)
            if (i > -1) demoAuthListeners.splice(i, 1)
          } } } }
        },
        signUp: async ({ email, phone, password, options }) => {
          const users = demoGetUsers()
          const identifier = email || phone
          if (users.find(u => u.email === identifier || u.phone === identifier)) {
            return { data: null, error: { message: 'Un compte existe déjà avec cet email.' } }
          }
          const newUser = {
            id: crypto.randomUUID(),
            email: email || null,
            phone: phone || null,
            password,
            user_metadata: options?.data || {},
            created_at: new Date().toISOString(),
          }
          users.push(newUser)
          demoSaveUsers(users)
          const sessionUser = { id: newUser.id, email: newUser.email, phone: newUser.phone, user_metadata: newUser.user_metadata }
          demoSetSession(sessionUser)
          demoNotify('SIGNED_IN', sessionUser)
          return { data: { user: sessionUser }, error: null }
        },
        signInWithPassword: async ({ email, phone, password }) => {
          const users = demoGetUsers()
          const found = users.find(u => {
            const id = email || phone
            return (u.email === id || u.phone === id) && u.password === password
          })
          if (!found) return { data: null, error: { message: 'Email ou mot de passe incorrect.' } }
          const sessionUser = { id: found.id, email: found.email, phone: found.phone, user_metadata: found.user_metadata }
          demoSetSession(sessionUser)
          demoNotify('SIGNED_IN', sessionUser)
          return { data: { user: sessionUser }, error: null }
        },
        verifyOtp: async () => ({ data: null, error: { message: 'OTP non disponible en mode démo.' } }),
        resetPasswordForEmail: async () => ({ data: null, error: { message: 'Réinitialisation non disponible en mode démo.' } }),
        signOut: async () => {
          demoSetSession(null)
          demoNotify('SIGNED_OUT', null)
        },
      },
      from: (table) => {
        const demoTable = () => { try { return JSON.parse(localStorage.getItem(`centrepub-${table}`) || '[]') } catch { return [] } }
        const demoTableSave = (data) => { try { localStorage.setItem(`centrepub-${table}`, JSON.stringify(data)) } catch {} }

        function buildQuery() {
          let filters = []
          let orderBy = null
          let orderAsc = true
          let limitN = null
          let cols = '*'

          const chain = {
            select: (c = '*') => { cols = c; return chain },
            eq: (col, val) => { filters.push(r => r[col] === val); return chain },
            neq: (col, val) => { filters.push(r => r[col] !== val); return chain },
            gt: (col, val) => { filters.push(r => r[col] > val); return chain },
            gte: (col, val) => { filters.push(r => r[col] >= val); return chain },
            lt: (col, val) => { filters.push(r => r[col] < val); return chain },
            lte: (col, val) => { filters.push(r => r[col] <= val); return chain },
            like: (col, pattern) => { const re = new RegExp('^' + pattern.replace(/%/g, '.*') + '$', 'i'); filters.push(r => re.test(r[col])); return chain },
            order: (col, opts) => { orderBy = col; orderAsc = opts?.ascending !== false; return chain },
            limit: (n) => { limitN = n; return chain },
            single: async () => {
              let rows = demoTable()
              for (const f of filters) rows = rows.filter(f)
              return { data: rows[0] || null, error: rows[0] ? null : { message: 'Not found' } }
            },
            maybeSingle: async () => {
              let rows = demoTable()
              for (const f of filters) rows = rows.filter(f)
              return { data: rows[0] || null, error: null }
            },
            then: (resolve) => {
              let rows = demoTable()
              for (const f of filters) rows = rows.filter(f)
              if (orderBy) rows = [...rows].sort((a, b) => {
                if (a[orderBy] < b[orderBy]) return orderAsc ? -1 : 1
                if (a[orderBy] > b[orderBy]) return orderAsc ? 1 : -1
                return 0
              })
              if (limitN) rows = rows.slice(0, limitN)
              resolve({ data: rows, error: null })
            },
          }
          return chain
        }

        return {
          select: (cols) => buildQuery().select(cols),
          insert: (rows) => ({
            select: () => {
              const q = buildQuery()
              return {
                single: async () => {
                  const arr = Array.isArray(rows) ? rows : [rows]
                  const all = demoTable()
                  const inserted = arr.map(r => ({ id: crypto.randomUUID(), ...r, created_at: new Date().toISOString() }))
                  all.push(...inserted)
                  demoTableSave(all)
                  return { data: inserted[0], error: null }
                },
                then: (resolve) => {
                  const arr = Array.isArray(rows) ? rows : [rows]
                  const all = demoTable()
                  const inserted = arr.map(r => ({ id: crypto.randomUUID(), ...r, created_at: new Date().toISOString() }))
                  all.push(...inserted)
                  demoTableSave(all)
                  resolve({ data: inserted, error: null })
                },
              }
            },
          }),
          update: (updates) => ({
            eq: (col, val) => ({
              select: () => ({
                single: async () => {
                  const rows = demoTable()
                  const idx = rows.findIndex(r => r[col] === val)
                  if (idx === -1) return { data: null, error: { message: 'Not found' } }
                  rows[idx] = { ...rows[idx], ...updates }
                  demoTableSave(rows)
                  return { data: rows[idx], error: null }
                },
                then: (resolve) => {
                  const rows = demoTable()
                  const updated = rows.map(r => r[col] === val ? { ...r, ...updates } : r)
                  demoTableSave(updated)
                  resolve({ data: updated.filter(r => r[col] === val), error: null })
                },
              }),
            }),
          }),
          delete: () => ({
            eq: (col, val) => ({
              eq: (col2, val2) => ({
                then: (resolve) => {
                  const rows = demoTable().filter(r => !(r[col] === val && r[col2] === val2))
                  demoTableSave(rows)
                  resolve({ data: null, error: null })
                },
              }),
              then: (resolve) => {
                const rows = demoTable().filter(r => r[col] !== val)
                demoTableSave(rows)
                resolve({ data: null, error: null })
              },
            }),
          }),
        }
      },
    }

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
