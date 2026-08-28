import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { getProfile, updateProfile } from '../services/profileService'

export function Profile() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [fullName, setFullName] = useState('')
  const [initialName, setInitialName] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    let active = true

    async function loadProfile() {
      try {
        const nextProfile = await getProfile(user.id)

        if (!active) return

        if (!nextProfile) {
          setErrorMessage('No pudimos encontrar la información de tu perfil.')
          return
        }

        const savedName = nextProfile.full_name?.trim() || ''
        setProfile(nextProfile)
        setFullName(savedName)
        setInitialName(savedName)
      } catch {
        if (active) {
          setErrorMessage(
            'No pudimos cargar tu perfil. Inténtalo nuevamente.',
          )
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProfile()

    return () => {
      active = false
    }
  }, [user.id])

  const initials = useMemo(
    () => getInitials(fullName || user.email || ''),
    [fullName, user.email],
  )
  const normalizedName = fullName.trim().replace(/\s+/g, ' ')
  const hasChanges = normalizedName !== initialName

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')

    if (!normalizedName) {
      setErrorMessage('Ingresa tu nombre completo.')
      return
    }

    setSaving(true)

    try {
      const updatedProfile = await updateProfile(user.id, normalizedName)
      setProfile(updatedProfile)
      setFullName(normalizedName)
      setInitialName(normalizedName)
      setSuccessMessage('Perfil actualizado correctamente.')
    } catch {
      setErrorMessage('No pudimos guardar los cambios. Inténtalo nuevamente.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <p className="text-slate-600" role="status">
        Cargando perfil...
      </p>
    )
  }

  return (
    <section className="mx-auto max-w-4xl" aria-labelledby="profile-title">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
          Mi cuenta
        </p>
        <h1
          className="mt-2 text-3xl font-bold tracking-tight text-slate-900"
          id="profile-title"
        >
          Perfil
        </h1>
        <p className="mt-3 text-slate-600">
          Mantén actualizada la información que usamos en tu experiencia de
          aprendizaje.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[16rem_1fr]">
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <div
            className="mx-auto flex size-24 items-center justify-center rounded-full bg-indigo-100 text-3xl font-bold text-indigo-700"
            aria-hidden="true"
          >
            {initials}
          </div>
          <p className="mt-4 font-semibold text-slate-900">
            {initialName || 'Estudiante'}
          </p>
          <p className="mt-1 break-all text-sm text-slate-500">{user.email}</p>
          {profile?.created_at && (
            <p className="mt-5 border-t border-slate-100 pt-5 text-sm text-slate-500">
              Miembro desde {formatDate(profile.created_at)}
            </p>
          )}
        </aside>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-semibold text-slate-900">
            Información personal
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Puedes modificar tu nombre. El correo está asociado a tu cuenta y
            no se puede cambiar desde aquí.
          </p>

          {errorMessage && (
            <p
              className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              role="alert"
            >
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p
              className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              role="status"
            >
              {successMessage}
            </p>
          )}

          {profile && (
            <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
              <div>
                <label
                  className="block text-sm font-medium text-slate-700"
                  htmlFor="full-name"
                >
                  Nombre completo
                </label>
                <input
                  className="mt-2 block w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                  id="full-name"
                  name="fullName"
                  onChange={(event) => {
                    setFullName(event.target.value)
                    setErrorMessage('')
                    setSuccessMessage('')
                  }}
                  placeholder="Tu nombre completo"
                  type="text"
                  value={fullName}
                  autoComplete="name"
                />
              </div>

              <div>
                <label
                  className="block text-sm font-medium text-slate-700"
                  htmlFor="email"
                >
                  Correo electrónico
                </label>
                <input
                  className="mt-2 block w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-slate-500"
                  id="email"
                  type="email"
                  value={user.email || ''}
                  readOnly
                  aria-describedby="email-help"
                />
                <p className="mt-2 text-xs text-slate-500" id="email-help">
                  Este correo se utiliza para iniciar sesión.
                </p>
              </div>

              <div className="flex justify-end border-t border-slate-100 pt-6">
                <button
                  className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:bg-slate-300"
                  type="submit"
                  disabled={saving || !hasChanges}
                >
                  {saving ? 'Guardando...' : 'Guardar cambios'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function getInitials(value) {
  const parts = value.trim().split(/\s+/).filter(Boolean)

  if (parts.length === 0) return 'E'

  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}

function formatDate(value) {
  return new Intl.DateTimeFormat('es-BO', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(value))
}
