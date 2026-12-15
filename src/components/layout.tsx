
import { Link, Outlet } from 'react-router'

export default function EstructuraGeneral() {
  return (
    <div className="min-h-screen bg-[#0D1117] text-white">

      <header className="border-b border-[#202A32]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <Link
            to="/"
            aria-label="GamePulse AI, volver al inicio"
            className="text-2xl font-bold tracking-tight text-[#7CFF6B]"
          >
            GamePulse AI
          </Link>

          <nav aria-label="Navegación principal">
            <ul className="flex items-center gap-6 text-sm">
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

      <main className="mx-auto min-h-[75vh] max-w-7xl px-6 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-[#202A32] px-6 py-6 text-center text-sm text-[#91A3B5]">
        GamePulse AI · Un punto de encuentro para jugadores.
      </footer>

    </div>
  )
}
