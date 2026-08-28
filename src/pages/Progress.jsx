import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProgressBar } from '../components/progress/ProgressBar'
import { useAuth } from '../hooks/useAuth'
import { getUserProgressSummary } from '../services/progressService'

export function Progress() {
  const { user } = useAuth()
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let active = true

    async function loadProgress() {
      try {
        const progressCourses = await getUserProgressSummary(user.id)

        if (active) setCourses(progressCourses)
      } catch {
        if (active) {
          setErrorMessage('No pudimos cargar tu progreso. Inténtalo nuevamente.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProgress()

    return () => {
      active = false
    }
  }, [user.id])

  return (
    <section aria-labelledby="progress-title">
      <h1
        className="text-3xl font-bold tracking-tight text-slate-900"
        id="progress-title"
      >
        Mi progreso
      </h1>
      <p className="mt-3 text-slate-600">
        Consulta tu avance en los cursos que has comenzado.
      </p>

      {loading && (
        <p className="mt-8 text-slate-600" role="status">
          Cargando progreso...
        </p>
      )}

      {!loading && errorMessage && (
        <p
          className="mt-8 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          {errorMessage}
        </p>
      )}

      {!loading && !errorMessage && courses.length === 0 && (
        <p className="mt-8 rounded-xl border border-slate-200 bg-white p-6 text-slate-600">
          Aún no tienes progreso registrado.
        </p>
      )}

      {!loading && !errorMessage && courses.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {courses.map((course) => (
            <article
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              key={course.id}
            >
              <h2 className="text-xl font-semibold text-slate-900">
                <Link
                  className="hover:text-indigo-700 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                  to={`/app/courses/${course.id}`}
                >
                  {course.title}
                </Link>
              </h2>
              <div className="mt-5">
                <ProgressBar
                  completedLessons={course.completedLessons}
                  label={`Progreso de ${course.title}`}
                  percentage={course.percentage}
                  totalLessons={course.totalLessons}
                />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
