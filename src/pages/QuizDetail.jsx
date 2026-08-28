import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { QuizQuestion } from '../components/quiz/QuizQuestion'
import { getQuizById, saveQuizAttempt } from '../services/quizService'

export function QuizDetail() {
  const { quizId } = useParams()
  const navigate = useNavigate()
  const [quiz, setQuiz] = useState(null)
  const [answers, setAnswers] = useState({})
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [validationMessage, setValidationMessage] = useState('')

  useEffect(() => {
    let active = true

    async function loadQuiz() {
      try {
        const selectedQuiz = await getQuizById(quizId)

        if (active) setQuiz(selectedQuiz)
      } catch {
        if (active) {
          setErrorMessage('No pudimos cargar el quiz. Inténtalo nuevamente.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadQuiz()

    return () => {
      active = false
    }
  }, [quizId])

  function handleOptionSelect(optionId) {
    const questionId = quiz.questions[currentQuestion].id

    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [questionId]: optionId,
    }))
    setValidationMessage('')
  }

  async function handleNext() {
    const question = quiz.questions[currentQuestion]

    if (!answers[question.id]) {
      setValidationMessage('Selecciona una respuesta para continuar.')
      return
    }

    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion((index) => index + 1)
      setValidationMessage('')
      return
    }

    if (quiz.questions.some((item) => !answers[item.id])) {
      setValidationMessage('Responde todas las preguntas antes de finalizar.')
      return
    }

    setSubmitting(true)
    setErrorMessage('')

    try {
      const result = await saveQuizAttempt(quiz.id, answers)

      navigate(`/app/quizzes/${quiz.id}/result/${result.attempt_id}`, {
        replace: true,
      })
    } catch {
      setErrorMessage('No pudimos guardar tu intento. Inténtalo nuevamente.')
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <p className="text-slate-600" role="status">
        Cargando quiz...
      </p>
    )
  }

  if (errorMessage && !quiz) {
    return <QuizError message={errorMessage} />
  }

  if (!quiz) {
    return <QuizError message="Quiz no encontrado." />
  }

  if (quiz.questions.length === 0) {
    return (
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {quiz.title}
        </h1>
        <p className="mt-5 rounded-xl border border-slate-200 bg-white p-6 text-slate-600">
          Este quiz todavía no tiene preguntas disponibles.
        </p>
        <BackToLessonLink lessonId={quiz.lesson_id} />
      </section>
    )
  }

  const question = quiz.questions[currentQuestion]
  const progressPercentage = Math.round(
    ((currentQuestion + 1) / quiz.questions.length) * 100,
  )

  return (
    <section aria-labelledby="quiz-title">
      <BackToLessonLink lessonId={quiz.lesson_id} />

      <header className="mt-6">
        <h1
          className="text-3xl font-bold tracking-tight text-slate-900"
          id="quiz-title"
        >
          {quiz.title}
        </h1>
        {quiz.description && (
          <p className="mt-3 max-w-3xl text-slate-600">{quiz.description}</p>
        )}
      </header>

      <div
        aria-label="Progreso del quiz"
        aria-valuemax="100"
        aria-valuemin="0"
        aria-valuenow={progressPercentage}
        className="mt-6 h-2 overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
      >
        <div
          className="h-full rounded-full bg-indigo-600 transition-[width]"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <QuizQuestion
          currentNumber={currentQuestion + 1}
          onSelect={handleOptionSelect}
          question={question}
          selectedOptionId={answers[question.id]}
          totalQuestions={quiz.questions.length}
        />

        {validationMessage && (
          <p className="mt-5 text-sm font-medium text-red-700" role="alert">
            {validationMessage}
          </p>
        )}

        {errorMessage && (
          <p className="mt-5 text-sm font-medium text-red-700" role="alert">
            {errorMessage}
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
          <button
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={currentQuestion === 0 || submitting}
            onClick={() => {
              setCurrentQuestion((index) => index - 1)
              setValidationMessage('')
            }}
            type="button"
          >
            Anterior
          </button>
          <button
            className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={submitting}
            onClick={handleNext}
            type="button"
          >
            {submitting
              ? 'Guardando...'
              : currentQuestion === quiz.questions.length - 1
                ? 'Finalizar quiz'
                : 'Siguiente'}
          </button>
        </div>
      </div>
    </section>
  )
}

function QuizError({ message }) {
  return (
    <section>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Quiz
      </h1>
      <p className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
        {message}
      </p>
      <Link
        className="mt-6 inline-flex text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
        to="/app/courses"
      >
        ← Volver a cursos
      </Link>
    </section>
  )
}

function BackToLessonLink({ lessonId }) {
  return (
    <Link
      className="inline-flex text-sm font-semibold text-indigo-700 hover:text-indigo-900 focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      to={`/app/lessons/${lessonId}`}
    >
      ← Volver a la lección
    </Link>
  )
}
