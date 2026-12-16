
import { Link } from 'react-router'
import CampoFormulario from '../components/CampoFormulario'
import BotonPrimario from '../components/BotonPrimario'

export default function CrearCuenta() {
  return (
    <section
      aria-labelledby="titulo-registro"
      className="mx-auto flex min-h-[65vh] w-full max-w-md flex-col justify-center py-8"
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

      <form className="space-y-5 rounded-2xl border border-[#202A32] bg-[#161D26] p-5 sm:p-8">
        <CampoFormulario
          etiqueta="Nombre de usuario"
          id="nombre-usuario"
          name="username"
          type="text"
          autoComplete="username"
          placeholder="Tu nick gamer"
        />

        <CampoFormulario
          etiqueta="Correo electrónico"
          id="correo-registro"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="jugador@ejemplo.com"
        />

        <CampoFormulario
          etiqueta="Contraseña"
          id="contrasena-registro"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Creá una contraseña"
        />

        <CampoFormulario
          etiqueta="Confirmar contraseña"
          id="confirmar-contrasena"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Repetí tu contraseña"
        />

        <BotonPrimario type="submit">
          Crear mi cuenta
        </BotonPrimario>

        <p className="text-center text-sm text-[#91A3B5]">
          ¿Ya tenés una cuenta?{' '}
          <Link
            to="/login"
            className="font-semibold text-[#7CFF6B] hover:underline"
          >
            Iniciá sesión
          </Link>
        </p>
      </form>
    </section>
  )
}

