
import { Link } from 'react-router'

export default function CrearCuenta() {
  return (
    <section
      aria-labelledby="titulo-registro"
      className="mx-auto flex min-h-[65vh] max-w-md flex-col justify-center py-10"
    >
      <div className="mb-8 space-y-3 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7CFF6B]">
          GAMEPULSE AI
        </span>

        <h1
          id="titulo-registro"
          className="text-3xl font-bold tracking-tight"
        >
          Tu lugar está acá.
        </h1>

        <p className="text-sm leading-relaxed text-[#91A3B5]">
          Creá tu cuenta y empezá a compartir el mundo gamer con otros jugadores.
        </p>
      </div>

      <form className="space-y-5 rounded-2xl border border-[#202A32] bg-[#161D26] p-6 sm:p-8">

        <div className="space-y-2">
          <label htmlFor="nombre-usuario" className="block text-sm font-medium">
            Nombre de usuario
          </label>

          <input
            id="nombre-usuario"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="Tu nick gamer"
            className="w-full rounded-lg border border-[#202A32] bg-[#0D1117] px-4 py-3 text-sm outline-none transition focus:border-[#7CFF6B]"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="correo-registro" className="block text-sm font-medium">
            Correo electrónico
          </label>

          <input
            id="correo-registro"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="jugador@ejemplo.com"
            className="w-full rounded-lg border border-[#202A32] bg-[#0D1117] px-4 py-3 text-sm outline-none transition focus:border-[#7CFF6B]"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="contrasena-registro" className="block text-sm font-medium">
            Contraseña
          </label>

          <input
            id="contrasena-registro"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="Creá una contraseña"
            className="w-full rounded-lg border border-[#202A32] bg-[#0D1117] px-4 py-3 text-sm outline-none transition focus:border-[#7CFF6B]"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="confirmar-contrasena" className="block text-sm font-medium">
            Confirmar contraseña
          </label>

          <input
            id="confirmar-contrasena"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Repetí tu contraseña"
            className="w-full rounded-lg border border-[#202A32] bg-[#0D1117] px-4 py-3 text-sm outline-none transition focus:border-[#7CFF6B]"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-[#7CFF6B] px-4 py-3 text-sm font-bold text-[#0D1117] transition hover:bg-[#96ff87] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CFF6B]"
        >
          Crear mi cuenta
        </button>

        <p className="text-center text-sm text-[#91A3B5]">
          ¿Ya tenés una cuenta?{' '}
          <Link
            to="/login"
            className="font-semibold text-[#7CFF6B] hover:underline"
          >
            Iniciá sesión!🤠
          </Link>
        </p>

      </form>
    </section>
  )
}
