import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { getLessonById } from '../services/courseService'
import {
  getLessonProgress,
  setLessonCompleted,
} from '../services/progressService'
import { getQuizByLessonId } from '../services/quizService'

export function LessonDetail() {
  const { lessonId } = useParams()
  const { user } = useAuth()
  const [lesson, setLesson] = useState(null)
  const [quiz, setQuiz] = useState(null)
  const [completed, setCompleted] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [progressError, setProgressError] = useState('')

  useEffect(() => {
    let active = true

    async function loadLesson() {
      try {
        const [selectedLesson, savedProgress, lessonQuiz] = await Promise.all([
          getLessonById(lessonId),
          getLessonProgress(user.id, lessonId),
          getQuizByLessonId(lessonId).catch(() => null),
        ])

        if (active) {
          setLesson(selectedLesson)
          setCompleted(savedProgress?.completed ?? false)
          setQuiz(lessonQuiz)
        }
      } catch {
        if (active) {
          setErrorMessage('No pudimos cargar la lección. Inténtalo nuevamente.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadLesson()

    return () => {
      active = false
    }
  }, [lessonId, user.id])

  async function handleProgressToggle() {
    const nextCompleted = !completed

    setSaving(true)
    setProgressError('')

    try {
      await setLessonCompleted(user.id, lesson.id, nextCompleted)
      setCompleted(nextCompleted)
    } catch {
      setProgressError('No se pudo actualizar el progreso.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <p className="text-slate-600" role="status">
        Cargando lección...
      </p>
    )
  }

  if (errorMessage) {
    return (
      <section>
        <p
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          {errorMessage}
        </p>
        <BackToCoursesLink />
      </section>
    )
  }

  if (!lesson) {
    return (
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Lección no encontrada
        </h1>
        <p className="mt-3 text-slate-600">
          La lección que buscas no existe o ya no está disponible.
        </p>
        <BackToCoursesLink />
      </section>
    )
  }

  return (
    <section aria-labelledby="lesson-title">
      <Link
        className="inline-flex text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        to={`/app/courses/${lesson.module.course_id}`}
      >
        ← Volver al curso
      </Link>

      <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
          {lesson.module.title} · Lección {lesson.position}
        </p>
        <h1
          className="mt-3 text-3xl font-bold tracking-tight text-slate-900"
          id="lesson-title"
        >
          {lesson.title}
        </h1>
        <div className="mt-8 max-w-3xl whitespace-pre-wrap leading-8 text-slate-700">
          {lesson.content || 'Esta lección aún no tiene contenido disponible.'}
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <p
            className={
              completed
                ? 'font-semibold text-emerald-700'
                : 'font-medium text-slate-600'
            }
          >
            {completed ? '✓ Lección completada' : '○ Lección pendiente'}
          </p>
          <button
            className="mt-4 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={saving}
            onClick={handleProgressToggle}
            type="button"
          >
            {saving
              ? 'Guardando...'
              : completed
                ? 'Marcar como pendiente'
                : 'Marcar como completada'}
          </button>

          {progressError && (
            <p className="mt-3 text-sm text-red-700" role="alert">
              {progressError}
            </p>
          )}
        </div>

        {quiz && (
          <section
            className="mt-8 border-t border-slate-200 pt-6"
            aria-labelledby="lesson-quiz-title"
          >
            <h2
              className="text-xl font-semibold text-slate-900"
              id="lesson-quiz-title"
            >
              Pon a prueba lo aprendido
            </h2>
            <p className="mt-2 text-slate-600">{quiz.title}</p>
            <Link
              className="mt-4 inline-flex rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              to={`/app/quizzes/${quiz.id}`}
            >
              Realizar quiz
            </Link>
          </section>
        )}
      </article>
    </section>
  )
}

function BackToCoursesLink() {
  return (
    <Link
      className="mt-6 inline-flex text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      to="/app/courses"
    >
      ← Volver a cursos
    </Link>
  )
}
