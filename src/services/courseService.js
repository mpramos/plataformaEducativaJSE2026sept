import { supabase } from '../lib/supabase'

const courseFields = 'id, title, description, created_at'
const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function getCourses() {
  const { data, error } = await supabase
    .from('courses')
    .select(courseFields)
    .order('created_at', { ascending: true })

  if (error) throw error

  return data ?? []
}

export async function getCourseById(courseId) {
  if (!uuidPattern.test(courseId)) return null

  const { data, error } = await supabase
    .from('courses')
    .select(courseFields)
    .eq('id', courseId)
    .maybeSingle()

  if (error) throw error

  return data
}
