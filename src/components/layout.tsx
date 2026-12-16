
import { Link, Outlet } from 'react-router'

export default function EstructuraGeneral() {
  return (
    <div className="min-h-screen bg-[#0D1117] text-white">
      <header className="border-b border-[#202A32]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">

          <Link
            to="/"
            aria-label="GamePulse AI, volver al inicio"
            className="text-center text-2xl font-bold tracking-tight text-[#7CFF6B] sm:text-left"
          >
            GamePulse AI
          </Link>

          <nav aria-label="Navegación principal">
            <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:justify-end sm:gap-6">
              <li>
                <Link to="/">Comunidad</Link>
              </li>
              <li>
                <Link to="/profile">Mi perfil</Link>
              </li>
              <li>
                <Link to="/login">Iniciar sesión</Link>
              </li>
              <li>
                <Link to="/register">Crear cuenta</Link>
              </li>
            </ul>
          </nav>

        </div>
      </header>

      <main className="mx-auto min-h-[75vh] max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>

      <footer className="border-t border-[#202A32] px-4 py-6 text-center text-sm text-[#91A3B5]">
        GamePulse AI · Un punto de encuentro para jugadores.
      </footer>
    </div>
  )
}
