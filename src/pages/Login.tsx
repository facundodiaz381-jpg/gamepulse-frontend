
import { Link } from 'react-router'
import CampoFormulario from '../components/CampoFormulario'
import BotonPrimario from '../components/BotonPrimario'

export default function IniciarSesion() {
  return (
    <section
      aria-labelledby="titulo-inicio-sesion"
      className="mx-auto flex min-h-[65vh] w-full max-w-md flex-col justify-center py-8"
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

      <form className="space-y-5 rounded-2xl border border-[#202A32] bg-[#161D26] p-5 sm:p-8">
        <CampoFormulario
          etiqueta="Correo electrónico"
          id="correo-electronico"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="usuario@ejemplo.com"
        />

        <CampoFormulario
          etiqueta="Contraseña"
          id="contrasena-login"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Ingresá tu contraseña"
        />

        <BotonPrimario type="submit">
          Iniciar sesión
        </BotonPrimario>

        <p className="text-center text-sm text-[#91A3B5]">
          ¿Todavía no tenés cuenta?{' '}
          <Link
            to="/register"
            className="font-semibold text-[#7CFF6B] hover:underline"
          >
            Registrate
          </Link>
        </p>
      </form>
    </section>
  )
}

