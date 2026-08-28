import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import {
  getQuizAttemptById,
  getUserQuizAttempts,
} from '../services/quizService'

export function QuizResult() {
  const { attemptId, quizId } = useParams()
  const { user } = useAuth()
  const [attempt, setAttempt] = useState(null)
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let active = true

    async function loadResult() {
      try {
        const [selectedAttempt, attempts] = await Promise.all([
          getQuizAttemptById(user.id, quizId, attemptId),
          getUserQuizAttempts(user.id, quizId),
        ])

        if (active) {
          setAttempt(selectedAttempt)
          setHistory(attempts)
        }
      } catch {
        if (active) {
          setErrorMessage('No pudimos cargar el resultado. Inténtalo nuevamente.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadResult()

    return () => {
      active = false
    }
  }, [attemptId, quizId, user.id])

  if (loading) {
    return (
      <p className="text-slate-600" role="status">
        Cargando resultado...
      </p>
    )
  }

  if (errorMessage) {
    return (
      <p
        className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700"
        role="alert"
      >
        {errorMessage}
      </p>
    )
  }

  if (!attempt) {
    return (
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Resultado no encontrado
        </h1>
        <p className="mt-3 text-slate-600">
          Este intento no existe o no pertenece a tu cuenta.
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

  return (
    <section aria-labelledby="result-title">
      <article className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
        <p className="text-sm font-semibold text-indigo-700">{attempt.quiz.title}</p>
        <h1
          className="mt-2 text-3xl font-bold tracking-tight text-slate-900"
          id="result-title"
        >
          Resultado
        </h1>
        <p className="mt-6 text-5xl font-bold text-slate-900">
          {attempt.percentage}%
        </p>
        <p className="mt-3 text-lg text-slate-600">
          {attempt.score} de {attempt.total_questions} correctas
        </p>
        <p className="mt-4 font-medium text-slate-700">
          {attempt.percentage >= 70 ? 'Buen trabajo.' : 'Sigue practicando.'}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            to={`/app/lessons/${attempt.quiz.lesson_id}`}
          >
            Volver a la lección
          </Link>
          <Link
            className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            to={`/app/quizzes/${attempt.quiz_id}`}
          >
            Intentar nuevamente
          </Link>
        </div>
      </article>

      <section className="mt-10" aria-labelledby="attempt-history-title">
        <h2
          className="text-2xl font-bold tracking-tight text-slate-900"
          id="attempt-history-title"
        >
          Historial de intentos
        </h2>
        <ol className="mt-5 space-y-3">
          {history.map((item, index) => (
            <li
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4"
              key={item.id}
            >
              <div>
                <p className="font-semibold text-slate-900">
                  Intento {history.length - index}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {formatAttemptDate(item.completed_at)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-slate-900">
                  {item.percentage}%
                </p>
                <p className="text-sm text-slate-600">
                  {item.score} de {item.total_questions}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </section>
  )
}

function formatAttemptDate(value) {
  return new Intl.DateTimeFormat('es', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}
