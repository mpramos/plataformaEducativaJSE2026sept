import { Link } from 'react-router-dom'

export function CourseCard({ course }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex-1">
        <h2 className="text-xl font-semibold text-slate-900">{course.title}</h2>
        <p className="mt-3 leading-7 text-slate-600">
          {course.description || 'Sin descripción disponible.'}
        </p>
      </div>

      <Link
        className="mt-6 inline-flex w-fit items-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        to={`/app/courses/${course.id}`}
      >
        Ver curso
      </Link>
    </article>
  )
}
