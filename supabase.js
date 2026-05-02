import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ── USERS ────────────────────────────────────────────────

export async function upsertUser(data) {
  const { error } = await supabase
    .from('users')
    .upsert(data, { onConflict: 'phone' })
  if (error) console.error('upsertUser:', error)
}

export async function getUserByPhone(phone) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('phone', phone)
    .single()
  if (error) return null
  return data
}

export async function getAllUsers() {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) return []
  return data
}

export async function setUserInside(phone, inside, entryTime = null) {
  const update = { inside, updated_at: new Date().toISOString() }
  if (inside && entryTime) update.last_entry = entryTime
  if (!inside) update.last_exit = new Date().toISOString()

  const { error } = await supabase
    .from('users')
    .update(update)
    .eq('phone', phone)
  if (error) console.error('setUserInside:', error)
}

// ── VISITS ───────────────────────────────────────────────

export async function logEntry(phone, name, purpose) {
  const { data, error } = await supabase
    .from('visits')
    .insert({
      phone,
      name,
      purpose,
      entry_time: new Date().toISOString(),
      date: new Date().toISOString().slice(0, 10)
    })
    .select()
    .single()
  if (error) { console.error('logEntry:', error); return null }
  return data
}

export async function logExit(visitId) {
  const exitTime = new Date().toISOString()
  const { data: visit } = await supabase
    .from('visits')
    .select('entry_time')
    .eq('id', visitId)
    .single()

  const durationMinutes = visit
    ? Math.floor((new Date(exitTime) - new Date(visit.entry_time)) / 60000)
    : null

  const { error } = await supabase
    .from('visits')
    .update({ exit_time: exitTime, duration_minutes: durationMinutes })
    .eq('id', visitId)
  if (error) console.error('logExit:', error)
}

export async function getActiveVisit(phone) {
  const { data, error } = await supabase
    .from('visits')
    .select('*')
    .eq('phone', phone)
    .is('exit_time', null)
    .order('entry_time', { ascending: false })
    .limit(1)
    .single()
  if (error) return null
  return data
}

export async function getTodayVisits() {
  const today = new Date().toISOString().slice(0, 10)
  const { data, error } = await supabase
    .from('visits')
    .select('*')
    .eq('date', today)
    .order('entry_time', { ascending: false })
  if (error) return []
  return data
}

export async function getAllVisits() {
  const { data, error } = await supabase
    .from('visits')
    .select('*')
    .order('entry_time', { ascending: false })
    .limit(200)
  if (error) return []
  return data
}

export async function getUsersInsideNow() {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('inside', true)
    .order('last_entry', { ascending: true })
  if (error) return []
  return data
}
