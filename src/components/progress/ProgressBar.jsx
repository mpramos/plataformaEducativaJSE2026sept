export function ProgressBar({
  completedLessons,
  label,
  percentage,
  totalLessons,
}) {
  return (
    <div>
      <div
        aria-label={label}
        aria-valuemax="100"
        aria-valuemin="0"
        aria-valuenow={percentage}
        className="h-3 overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-indigo-600 transition-[width]"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-2xl font-bold text-slate-900">{percentage}%</p>
        <p className="text-sm text-slate-600">
          {completedLessons} de {totalLessons} lecciones completadas
        </p>
      </div>
    </div>
  )
}
