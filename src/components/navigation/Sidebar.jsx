import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'

const navigationItems = [
  { label: 'Dashboard', to: '/app', end: true },
  { label: 'Cursos', to: '/app/courses' },
  { label: 'Progreso', to: '/app/progress' },
  { label: 'Perfil', to: '/app/profile' },
]

function NavigationLinks({ onNavigate }) {
  return (
    <nav aria-label="Navegación principal" className="space-y-1">
      {navigationItems.map(({ end, label, to }) => (
        <NavLink
          className={({ isActive }) =>
            [
              'block rounded-lg px-3 py-2.5 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
              isActive
                ? 'bg-indigo-50 text-indigo-700'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
            ].join(' ')
          }
          end={end}
          key={to}
          onClick={onNavigate}
          to={to}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

export function Sidebar({ mobileOpen, onMobileClose, userEmail }) {
  useEffect(() => {
    if (!mobileOpen) return undefined

    function handleEscape(event) {
      if (event.key === 'Escape') onMobileClose()
    }

    window.addEventListener('keydown', handleEscape)

    return () => window.removeEventListener('keydown', handleEscape)
  }, [mobileOpen, onMobileClose])

  return (
    <>
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 border-r border-slate-200 bg-white p-5 md:block">
        <NavigationLinks />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            aria-label="Cerrar menú de navegación"
            className="absolute inset-0 bg-slate-950/40"
            onClick={onMobileClose}
            type="button"
          />

          <aside
            aria-label="Menú móvil"
            className="relative flex h-full w-72 max-w-[85vw] flex-col bg-white p-5 shadow-xl"
            id="mobile-navigation"
          >
            <div className="mb-7 flex items-center justify-between">
              <span className="text-lg font-bold text-indigo-600">EduAI</span>
              <button
                aria-label="Cerrar menú"
                className="inline-flex size-10 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                onClick={onMobileClose}
                type="button"
              >
                <svg
                  aria-hidden="true"
                  className="size-5"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m6 6 12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                </svg>
              </button>
            </div>

            <NavigationLinks onNavigate={onMobileClose} />

            <div className="mt-auto border-t border-slate-200 pt-4">
              <p className="text-xs text-slate-500">Usuario autenticado</p>
              <p className="mt-1 truncate text-sm font-medium text-slate-700">
                {userEmail ?? 'Usuario'}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
