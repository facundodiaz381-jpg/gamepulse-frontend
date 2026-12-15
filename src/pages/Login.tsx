
import { Link } from 'react-router'

export default function IniciarSesion() {
  return (
    <section
      aria-labelledby="titulo-inicio-sesion"
      className="mx-auto flex min-h-[65vh] max-w-md flex-col justify-center"
    >
      <div className="mb-8 space-y-3 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7CFF6B]">
          GAMEPULSE AI
        </span>

        <h1
          id="titulo-inicio-sesion"
          className="text-3xl font-bold tracking-tight"
        >
          Qué bueno tenerte de vuelta.
        </h1>

        <p className="text-sm leading-relaxed text-[#91A3B5]">
          Ingresá a tu cuenta y seguí conectado con la comunidad.
        </p>
      </div>

      <form className="space-y-5 rounded-2xl border border-[#202A32] bg-[#161D26] p-6 sm:p-8">

        <div className="space-y-2">
          <label
            htmlFor="correo-electronico"
            className="block text-sm font-medium"
          >
            Correo electrónico
          </label>

          <input
            id="correo-electronico"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="usuario@ejemplo.com"
            className="w-full rounded-lg border border-[#202A32] bg-[#0D1117] px-4 py-3 text-sm outline-none transition focus:border-[#7CFF6B]"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contraseña"
            className="block text-sm font-medium"
          >
            Contraseña
          </label>

          <input
            id="contraseña"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Ingresá tu contraseña"
            className="w-full rounded-lg border border-[#202A32] bg-[#0D1117] px-4 py-3 text-sm outline-none transition focus:border-[#7CFF6B]"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-[#7CFF6B] px-4 py-3 text-sm font-bold text-[#0D1117] transition hover:bg-[#96ff87] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CFF6B]"
        >
          Iniciar sesión
        </button>

        <p className="text-center text-sm text-[#91A3B5]">
          ¿Todavía no tenés cuenta?{' '}
          <Link
            to="/register"
            className="font-semibold text-[#7CFF6B] hover:underline"
          >
            Registrate!👽
          </Link>
        </p>

      </form>
    </section>
  )
}
