import { useEffect, useState } from 'react'
import { CourseCard } from '../components/courses/CourseCard'
import { getCourses } from '../services/courseService'

export function Courses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let active = true

    async function loadCourses() {
      try {
        const availableCourses = await getCourses()

        if (active) setCourses(availableCourses)
      } catch {
        if (active) {
          setErrorMessage('No pudimos cargar los cursos. Inténtalo nuevamente.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadCourses()

    return () => {
      active = false
    }
  }, [])

  return (
    <section aria-labelledby="courses-title">
      <h1
        className="text-3xl font-bold tracking-tight text-slate-900"
        id="courses-title"
      >
        Cursos
      </h1>
      <p className="mt-3 text-slate-600">Explora los cursos disponibles.</p>

      {loading && (
        <p className="mt-8 text-slate-600" role="status">
          Cargando cursos...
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
          Todavía no hay cursos disponibles.
        </p>
      )}

      {!loading && !errorMessage && courses.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard course={course} key={course.id} />
          ))}
        </div>
      )}
    </section>
  )
}
