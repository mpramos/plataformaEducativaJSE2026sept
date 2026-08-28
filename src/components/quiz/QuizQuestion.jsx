export function QuizQuestion({
  currentNumber,
  onSelect,
  question,
  selectedOptionId,
  totalQuestions,
}) {
  return (
    <fieldset>
      <legend className="text-2xl font-semibold leading-tight text-slate-900">
        {question.question_text}
      </legend>
      <p className="mt-3 text-sm font-medium text-slate-500">
        Pregunta {currentNumber} de {totalQuestions}
      </p>

      <div className="mt-6 space-y-3">
        {question.options.map((option) => {
          const inputId = `quiz-option-${option.id}`

          return (
            <label
              className="flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-slate-700 transition has-checked:border-indigo-500 has-checked:bg-indigo-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-indigo-600 hover:border-indigo-300"
              htmlFor={inputId}
              key={option.id}
            >
              <input
                checked={selectedOptionId === option.id}
                className="size-4 accent-indigo-600"
                id={inputId}
                name={`question-${question.id}`}
                onChange={() => onSelect(option.id)}
                type="radio"
                value={option.id}
              />
              <span>{option.option_text}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
