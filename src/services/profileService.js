import { supabase } from '../lib/supabase'

export async function getProfileName(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', userId)
    .maybeSingle()

  if (error) throw error

  return data?.full_name?.trim() || null
}
