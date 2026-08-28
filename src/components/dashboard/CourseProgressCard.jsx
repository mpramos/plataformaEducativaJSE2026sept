import { Link } from 'react-router-dom'
import { ProgressBar } from '../progress/ProgressBar'

export function CourseProgressCard({ course }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-semibold text-slate-900">{course.title}</h3>
      <div className="mt-5">
        <ProgressBar
          completedLessons={course.completedLessons}
          label={`Progreso de ${course.title}`}
          percentage={course.percentage}
          totalLessons={course.totalLessons}
        />
      </div>
      <Link
        className="mt-6 inline-flex rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        to={`/app/courses/${course.id}`}
      >
        Ver curso
      </Link>
    </article>
  )
}
