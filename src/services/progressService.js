import { supabase } from '../lib/supabase'

const progressFields = 'lesson_id, completed, completed_at'
const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function getLessonProgress(userId, lessonId) {
  if (!uuidPattern.test(lessonId)) return null

  const { data, error } = await supabase
    .from('lesson_progress')
    .select(progressFields)
    .eq('user_id', userId)
    .eq('lesson_id', lessonId)
    .maybeSingle()

  if (error) throw error

  return data
}

export async function setLessonCompleted(userId, lessonId, completed) {
  if (!uuidPattern.test(lessonId)) {
    throw new Error('Invalid lesson id')
  }

  const { error } = await supabase.from('lesson_progress').upsert(
    {
      user_id: userId,
      lesson_id: lessonId,
      completed,
      completed_at: completed ? new Date().toISOString() : null,
    },
    { onConflict: 'user_id,lesson_id' },
  )

  if (error) throw error
}

export async function getCourseProgress(userId, lessonIds) {
  if (lessonIds.length === 0) return summarizeProgress([], [])

  const { data, error } = await supabase
    .from('lesson_progress')
    .select(progressFields)
    .eq('user_id', userId)
    .in('lesson_id', lessonIds)

  if (error) throw error

  return summarizeProgress(lessonIds, data ?? [])
}

export async function getUserProgress(userId) {
  const { data, error } = await supabase
    .from('lesson_progress')
    .select(progressFields)
    .eq('user_id', userId)

  if (error) throw error

  return data ?? []
}

export async function getUserProgressSummary(userId) {
  const [courseContent, progress] = await Promise.all([
    getCourseContent(),
    getUserProgress(userId),
  ])
  const progressByLesson = new Map(
    progress.map((item) => [item.lesson_id, item]),
  )

  return courseContent
    .map((course) => {
      const lessonIds = course.modules.flatMap((module) =>
        module.lessons.map((lesson) => lesson.id),
      )
      const courseProgress = lessonIds
        .map((lessonId) => progressByLesson.get(lessonId))
        .filter(Boolean)

      return {
        id: course.id,
        title: course.title,
        hasProgress: courseProgress.length > 0,
        ...summarizeProgress(lessonIds, courseProgress),
      }
    })
    .filter((course) => course.hasProgress)
}

export function summarizeProgress(lessonIds, progress) {
  const completedLessonIds = new Set(
    progress.filter((item) => item.completed).map((item) => item.lesson_id),
  )
  const totalLessons = lessonIds.length
  const completedLessons = lessonIds.filter((lessonId) =>
    completedLessonIds.has(lessonId),
  ).length
  const percentage =
    totalLessons === 0
      ? 0
      : Math.round((completedLessons / totalLessons) * 100)

  return {
    completedLessonIds,
    completedLessons,
    totalLessons,
    percentage,
  }
}

async function getCourseContent() {
  const { data, error } = await supabase
    .from('courses')
    .select('id, title, modules(id, lessons(id))')
    .order('created_at', { ascending: true })

  if (error) throw error

  return data ?? []
}
