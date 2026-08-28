import { Link } from 'react-router-dom'

export function LessonItem({ lesson }) {
  return (
    <li>
      <Link
        className="flex flex-col items-start gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:flex-row sm:items-center sm:justify-between"
        to={`/app/lessons/${lesson.id}`}
      >
        <span className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-600"
          >
            {lesson.position}
          </span>
          <span className="font-medium">
            <span className="sr-only">Lección {lesson.position}: </span>
            {lesson.title}
          </span>
        </span>
        <span
          className={
            lesson.completed
              ? 'text-sm font-semibold text-emerald-700'
              : 'text-sm font-medium text-slate-500'
          }
        >
          {lesson.completed ? '✓ Completada' : '○ Pendiente'}
        </span>
      </Link>
    </li>
  )
}
