import { supabase } from '../lib/supabase'

export async function getProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, created_at')
    .eq('id', userId)
    .maybeSingle()

  if (error) throw error

  return data
}

export async function getProfileName(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', userId)
    .maybeSingle()

  if (error) throw error

  return data?.full_name?.trim() || null
}

export async function updateProfile(userId, fullName) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ full_name: fullName })
    .eq('id', userId)
    .select('id, full_name, created_at')
    .single()

  if (error) throw error

  return data
}
