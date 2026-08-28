export function Header({
  mobileMenuOpen,
  onMenuClick,
  onSignOut,
  signingOut,
  userEmail,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <button
            aria-controls="mobile-navigation"
            aria-expanded={mobileMenuOpen}
            aria-label="Abrir menú de navegación"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 md:hidden"
            onClick={onMenuClick}
            type="button"
          >
            <svg
              aria-hidden="true"
              className="size-5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
              />
            </svg>
          </button>

          <span className="text-xl font-bold tracking-tight text-indigo-600">
            EduAI
          </span>
        </div>

        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div className="hidden min-w-0 text-right sm:block">
            <p className="text-xs text-slate-500">Usuario autenticado</p>
            <p className="max-w-48 truncate text-sm font-medium text-slate-700">
              {userEmail ?? 'Usuario'}
            </p>
          </div>

          <button
            className="shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 sm:px-4"
            disabled={signingOut}
            onClick={onSignOut}
            type="button"
          >
            {signingOut ? 'Saliendo...' : 'Cerrar sesión'}
          </button>
        </div>
      </div>
    </header>
  )
}
