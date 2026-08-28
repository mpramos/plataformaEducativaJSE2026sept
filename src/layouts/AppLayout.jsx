import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Header } from '../components/navigation/Header'
import { Sidebar } from '../components/navigation/Sidebar'
import { useAuth } from '../hooks/useAuth'

export function AppLayout() {
  const navigate = useNavigate()
  const { user, signOut } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSignOut() {
    setErrorMessage('')
    setSigningOut(true)

    try {
      await signOut()
      navigate('/login', { replace: true })
    } catch {
      setErrorMessage('No pudimos cerrar la sesión. Inténtalo nuevamente.')
      setSigningOut(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Header
        mobileMenuOpen={mobileMenuOpen}
        onMenuClick={() => setMobileMenuOpen(true)}
        onSignOut={handleSignOut}
        signingOut={signingOut}
        userEmail={user?.email}
      />

      <div className="mx-auto flex max-w-[1600px]">
        <Sidebar
          mobileOpen={mobileMenuOpen}
          onMobileClose={() => setMobileMenuOpen(false)}
          userEmail={user?.email}
        />

        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8" id="main-content">
          {errorMessage && (
            <p
              className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              role="alert"
            >
              {errorMessage}
            </p>
          )}

          <Outlet />
        </main>
      </div>
    </div>
  )
}
