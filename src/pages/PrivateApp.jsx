import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export function PrivateApp() {
  const navigate = useNavigate()
  const { signOut } = useAuth()
  const [errorMessage, setErrorMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSignOut() {
    setErrorMessage('')
    setLoading(true)

    try {
      await signOut()
      navigate('/login', { replace: true })
    } catch {
      setErrorMessage('No pudimos cerrar la sesión. Inténtalo nuevamente.')
      setLoading(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-6">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200">
        <p className="text-sm font-semibold text-indigo-600">EduAI</p>
        <h1 className="mt-3 text-2xl font-bold text-slate-900">
          Usuario autenticado
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Esta es una página privada temporal.
        </p>

        {errorMessage && (
          <p
            className="mt-5 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
            role="alert"
          >
            {errorMessage}
          </p>
        )}

        <button
          className="mt-6 w-full rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={loading}
          onClick={handleSignOut}
          type="button"
        >
          {loading ? 'Cerrando sesión...' : 'Cerrar sesión'}
        </button>
      </section>
    </main>
  )
}
