import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getLessonById } from '../services/courseService'

export function LessonDetail() {
  const { lessonId } = useParams()
  const [lesson, setLesson] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let active = true

    async function loadLesson() {
      try {
        const selectedLesson = await getLessonById(lessonId)

        if (active) setLesson(selectedLesson)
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
  }, [lessonId])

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
