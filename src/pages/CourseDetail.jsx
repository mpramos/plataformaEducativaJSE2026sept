import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCourseById } from '../services/courseService'

export function CourseDetail() {
  const { courseId } = useParams()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let active = true

    async function loadCourse() {
      try {
        const selectedCourse = await getCourseById(courseId)

        if (active) setCourse(selectedCourse)
      } catch {
        if (active) {
          setErrorMessage('No pudimos cargar el curso. Inténtalo nuevamente.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadCourse()

    return () => {
      active = false
    }
  }, [courseId])

  if (loading) {
    return (
      <p className="text-slate-600" role="status">
        Cargando curso...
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

  if (!course) {
    return (
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Curso no encontrado
        </h1>
        <p className="mt-3 text-slate-600">
          El curso que buscas no existe o ya no está disponible.
        </p>
        <BackToCoursesLink />
      </section>
    )
  }

  return (
    <section aria-labelledby="course-title">
      <BackToCoursesLink />

      <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1
          className="text-3xl font-bold tracking-tight text-slate-900"
          id="course-title"
        >
          {course.title}
        </h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-600">
          {course.description || 'Sin descripción disponible.'}
        </p>

        <div className="mt-8 rounded-xl bg-slate-50 p-5 text-slate-600">
          El contenido de este curso estará disponible en la siguiente fase.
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
