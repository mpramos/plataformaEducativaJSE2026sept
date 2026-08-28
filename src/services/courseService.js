import { supabase } from '../lib/supabase'

const courseFields = 'id, title, description, created_at'
const moduleFields = 'id, course_id, title, position, created_at'
const lessonFields = 'id, module_id, title, content, position, created_at'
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

export async function getModulesByCourse(courseId) {
  if (!uuidPattern.test(courseId)) return []

  const { data, error } = await supabase
    .from('modules')
    .select(moduleFields)
    .eq('course_id', courseId)
    .order('position', { ascending: true })

  if (error) throw error

  return data ?? []
}

export async function getLessonsByModuleIds(moduleIds) {
  if (moduleIds.length === 0) return []

  const { data, error } = await supabase
    .from('lessons')
    .select(lessonFields)
    .in('module_id', moduleIds)
    .order('position', { ascending: true })

  if (error) throw error

  return data ?? []
}

export async function getLessonById(lessonId) {
  if (!uuidPattern.test(lessonId)) return null

  const { data, error } = await supabase
    .from('lessons')
    .select(
      `${lessonFields}, module:modules!inner(id, title, course_id)`,
    )
    .eq('id', lessonId)
    .maybeSingle()

  if (error) throw error

  return data
}
