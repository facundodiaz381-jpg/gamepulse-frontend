
import { Link, Outlet, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'

export default function EstructuraGeneral() {
  const { usuario, autenticado, cargando, cerrarSesion } = useAuth()
  const navigate = useNavigate()

  async function manejarCierreSesion() {
    try {
      await cerrarSesion()
      navigate('/login', { replace: true })
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    }
  }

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
                <Link to="/" className="transition hover:text-[#7CFF6B]">
                  Comunidad
                </Link>
              </li>

              {!cargando && autenticado && (
                <>
                  <li>
                    <Link
                      to="/profile"
                      className="transition hover:text-[#7CFF6B]"
                    >
                      Mi perfil
                    </Link>
                  </li>

                  <li>
                    <span className="text-[#7CFF6B]">
                      {usuario?.nombre}
                    </span>
                  </li>

                  <li>
                    <button
                      type="button"
                      onClick={manejarCierreSesion}
                      className="transition hover:text-red-400"
                    >
                      Cerrar sesión
                    </button>
                  </li>
                </>
              )}

              {!cargando && !autenticado && (
                <>
                  <li>
                    <Link
                      to="/login"
                      className="transition hover:text-[#7CFF6B]"
                    >
                      Iniciar sesión
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/register"
                      className="transition hover:text-[#7CFF6B]"
                    >
                      Crear cuenta
                    </Link>
                  </li>
                </>
              )}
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
