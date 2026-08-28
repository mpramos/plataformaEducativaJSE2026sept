import { supabase } from '../lib/supabase'

const uuidPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export async function getQuizByLessonId(lessonId) {
  if (!uuidPattern.test(lessonId)) return null

  const { data, error } = await supabase
    .from('quizzes')
    .select('id, lesson_id, title')
    .eq('lesson_id', lessonId)
    .maybeSingle()

  if (error) throw error

  return data
}

export async function getQuizById(quizId) {
  if (!uuidPattern.test(quizId)) return null

  const { data, error } = await supabase
    .from('quizzes')
    .select(
      `
        id,
        lesson_id,
        title,
        description,
        questions:quiz_questions(
          id,
          question_text,
          position,
          options:quiz_options(id, question_id, option_text, position)
        )
      `,
    )
    .eq('id', quizId)
    .maybeSingle()

  if (error) throw error
  if (!data) return null

  return {
    ...data,
    questions: [...data.questions]
      .sort((first, second) => first.position - second.position)
      .map((question) => ({
        ...question,
        options: [...question.options].sort(
          (first, second) => first.position - second.position,
        ),
      })),
  }
}

export async function saveQuizAttempt(quizId, answers) {
  const answerPayload = Object.entries(answers).map(
    ([questionId, selectedOptionId]) => ({
      question_id: questionId,
      selected_option_id: selectedOptionId,
    }),
  )
  const { data, error } = await supabase.rpc('submit_quiz_attempt', {
    p_quiz_id: quizId,
    p_answers: answerPayload,
  })

  if (error) throw error

  return data
}

export async function getQuizAttemptById(userId, quizId, attemptId) {
  if (!uuidPattern.test(quizId) || !uuidPattern.test(attemptId)) return null

  const { data, error } = await supabase
    .from('quiz_attempts')
    .select(
      `
        id,
        quiz_id,
        score,
        total_questions,
        percentage,
        completed_at,
        quiz:quizzes!inner(id, lesson_id, title)
      `,
    )
    .eq('id', attemptId)
    .eq('quiz_id', quizId)
    .eq('user_id', userId)
    .maybeSingle()

  if (error) throw error

  return data
}

export async function getUserQuizAttempts(userId, quizId) {
  if (!uuidPattern.test(quizId)) return []

  const { data, error } = await supabase
    .from('quiz_attempts')
    .select('id, score, total_questions, percentage, completed_at')
    .eq('user_id', userId)
    .eq('quiz_id', quizId)
    .order('completed_at', { ascending: false })

  if (error) throw error

  return data ?? []
}
