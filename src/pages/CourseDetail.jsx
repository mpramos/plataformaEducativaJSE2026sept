import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ModuleSection } from '../components/courses/ModuleSection'
import { ProgressBar } from '../components/progress/ProgressBar'
import { useAuth } from '../hooks/useAuth'
import {
  getCourseById,
  getLessonsByModuleIds,
  getModulesByCourse,
} from '../services/courseService'
import { getCourseProgress } from '../services/progressService'

export function CourseDetail() {
  const { courseId } = useParams()
  const { user } = useAuth()
  const [course, setCourse] = useState(null)
  const [modules, setModules] = useState([])
  const [progress, setProgress] = useState({
    completedLessons: 0,
    percentage: 0,
    totalLessons: 0,
  })
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let active = true

    async function loadCourseContent() {
      try {
        const [selectedCourse, courseModules] = await Promise.all([
          getCourseById(courseId),
          getModulesByCourse(courseId),
        ])

        if (!selectedCourse) {
          if (active) setCourse(null)
          return
        }

        const lessons = await getLessonsByModuleIds(
          courseModules.map((module) => module.id),
        )
        const courseProgress = await getCourseProgress(
          user.id,
          lessons.map((lesson) => lesson.id),
        )
        const lessonsByModule = groupLessonsByModule(lessons)
        const modulesWithLessons = courseModules.map((module) => ({
          ...module,
          lessons: (lessonsByModule[module.id] ?? []).map((lesson) => ({
            ...lesson,
            completed: courseProgress.completedLessonIds.has(lesson.id),
          })),
        }))

        if (active) {
          setCourse(selectedCourse)
          setModules(modulesWithLessons)
          setProgress(courseProgress)
        }
      } catch {
        if (active) {
          setErrorMessage('No pudimos cargar el curso. Inténtalo nuevamente.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadCourseContent()

    return () => {
      active = false
    }
  }, [courseId, user.id])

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

      <header className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1
          className="text-3xl font-bold tracking-tight text-slate-900"
          id="course-title"
        >
          {course.title}
        </h1>
        <p className="mt-4 max-w-3xl leading-7 text-slate-600">
          {course.description || 'Sin descripción disponible.'}
        </p>
      </header>

      <section
        className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        aria-labelledby="course-progress-title"
      >
        <h2
          className="text-xl font-semibold text-slate-900"
          id="course-progress-title"
        >
          Progreso del curso
        </h2>
        <div className="mt-5">
          <ProgressBar
            completedLessons={progress.completedLessons}
            label={`Progreso de ${course.title}`}
            percentage={progress.percentage}
            totalLessons={progress.totalLessons}
          />
        </div>
      </section>

      <section className="mt-8" aria-labelledby="course-content-title">
        <h2
          className="text-2xl font-bold tracking-tight text-slate-900"
          id="course-content-title"
        >
          Contenido del curso
        </h2>

        {modules.length === 0 ? (
          <p className="mt-5 rounded-xl border border-slate-200 bg-white p-6 text-slate-600">
            Este curso aún no tiene módulos disponibles.
          </p>
        ) : (
          <div className="mt-5 space-y-5">
            {modules.map((module) => (
              <ModuleSection key={module.id} module={module} />
            ))}
          </div>
        )}
      </section>
    </section>
  )
}

function groupLessonsByModule(lessons) {
  return lessons.reduce((groups, lesson) => {
    const moduleLessons = groups[lesson.module_id] ?? []

    return {
      ...groups,
      [lesson.module_id]: [...moduleLessons, lesson],
    }
  }, {})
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
