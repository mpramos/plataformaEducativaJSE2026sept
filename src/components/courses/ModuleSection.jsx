import { LessonItem } from './LessonItem'

export function ModuleSection({ module }) {
  const titleId = `module-${module.id}-title`

  return (
    <section
      aria-labelledby={titleId}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
        Módulo {module.position}
      </p>
      <h3 className="mt-2 text-xl font-semibold text-slate-900" id={titleId}>
        {module.title}
      </h3>

      {module.lessons.length === 0 ? (
        <p className="mt-4 text-slate-600">
          Este módulo aún no tiene lecciones.
        </p>
      ) : (
        <ol className="mt-5 space-y-3" aria-label={`Lecciones de ${module.title}`}>
          {module.lessons.map((lesson) => (
            <LessonItem key={lesson.id} lesson={lesson} />
          ))}
        </ol>
      )}
    </section>
  )
}
