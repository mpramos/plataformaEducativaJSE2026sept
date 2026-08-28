import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getRegisterErrorMessage } from '../lib/auth-errors'
import { supabase } from '../lib/supabase'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const minimumPasswordLength = 8

export function Register() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')

    const normalizedName = fullName.trim()
    const normalizedEmail = email.trim()

    if (
      !normalizedName ||
      !normalizedEmail ||
      !password ||
      !passwordConfirmation
    ) {
      setErrorMessage('Completa todos los campos.')
      return
    }

    if (!emailPattern.test(normalizedEmail)) {
      setErrorMessage('Ingresa un correo electrónico válido.')
      return
    }

    if (password.length < minimumPasswordLength) {
      setErrorMessage(
        `La contraseña debe tener al menos ${minimumPasswordLength} caracteres.`,
      )
      return
    }

    if (password !== passwordConfirmation) {
      setErrorMessage('Las contraseñas no coinciden.')
      return
    }

    setLoading(true)

    const { data, error } = await supabase.auth.signUp({
      email: normalizedEmail,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/app`,
        data: {
          full_name: normalizedName,
        },
      },
    })

    setLoading(false)

    if (error) {
      setErrorMessage(getRegisterErrorMessage(error))
      return
    }

    if (data.session) {
      navigate('/app', { replace: true })
      return
    }

    setSuccessMessage(
      'Cuenta creada. Revisa tu correo electrónico para confirmar el registro antes de iniciar sesión.',
    )
    setPassword('')
    setPasswordConfirmation('')
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-6 py-12">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
        <p className="text-sm font-semibold text-indigo-600">EduAI</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Crear cuenta
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Completa tus datos para registrarte.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
          <div>
            <label
              className="block text-sm font-medium text-slate-700"
              htmlFor="full-name"
            >
              Nombre completo
            </label>
            <input
              autoComplete="name"
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              id="full-name"
              onChange={(event) => setFullName(event.target.value)}
              type="text"
              value={fullName}
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium text-slate-700"
              htmlFor="email"
            >
              Email
            </label>
            <input
              autoComplete="email"
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              id="email"
              onChange={(event) => setEmail(event.target.value)}
              type="email"
              value={email}
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium text-slate-700"
              htmlFor="password"
            >
              Contraseña
            </label>
            <input
              autoComplete="new-password"
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              id="password"
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              value={password}
            />
          </div>

          <div>
            <label
              className="block text-sm font-medium text-slate-700"
              htmlFor="password-confirmation"
            >
              Confirmar contraseña
            </label>
            <input
              autoComplete="new-password"
              className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              id="password-confirmation"
              onChange={(event) => setPasswordConfirmation(event.target.value)}
              type="password"
              value={passwordConfirmation}
            />
          </div>

          {errorMessage && (
            <p
              className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
              role="alert"
            >
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p
              className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700"
              role="status"
            >
              {successMessage}
            </p>
          )}

          <button
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={loading}
            type="submit"
          >
            {loading ? 'Creando cuenta...' : 'Registrarme'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          ¿Ya tienes cuenta?{' '}
          <Link className="font-semibold text-indigo-600 hover:text-indigo-700" to="/login">
            Iniciar sesión
          </Link>
        </p>
      </section>
    </main>
  )
}
