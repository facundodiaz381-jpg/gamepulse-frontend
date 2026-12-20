import { useState, type ComponentProps } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import CampoFormulario from '../components/CampoFormulario'
import BotonPrimario from '../components/BotonPrimario'
import { apiRequest } from '../services/api'
import { useAuth } from '../context/AuthContext'

type LoginResponse = {
  mensaje: string
  usuario: {
    id: string
    nombre: string
    email: string
    avatar: string
    rol: string
  }
}

type LocationState = {
  mensaje?: string
}

type FormularioEvento = Parameters<
  NonNullable<ComponentProps<'form'>['onSubmit']>
>[0]

export default function IniciarSesion() {
  const navigate = useNavigate()
  const location = useLocation()
  const state = (location.state || {}) as LocationState
  const { refrescarSesion } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  async function manejarLogin(event: FormularioEvento) {
    event.preventDefault()
    setError('')

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Ingresá un correo electrónico válido.')
      return
    }

    if (!password) {
      setError('Ingresá tu contraseña.')
      return
    }

    setCargando(true)

    try {
      await apiRequest<LoginResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: email.trim(),
          password,
        }),
      })

      await refrescarSesion()

      navigate('/', { replace: true })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo iniciar sesión. Intentá nuevamente.',
      )
    } finally {
      setCargando(false)
    }
  }

  return (
    <section className="mx-auto flex min-h-[65vh] w-full max-w-md flex-col justify-center py-8">
      <div className="mb-8 space-y-3 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7CFF6B]">
          GAMEPULSE AI
        </span>

        <h1 className="text-3xl font-bold tracking-tight">
          Volvé al juego.
        </h1>

        <p className="text-sm leading-relaxed text-[#91A3B5]">
          Iniciá sesión y conectate con tu comunidad gamer.
        </p>
      </div>

      <form
        onSubmit={manejarLogin}
        className="space-y-5 rounded-2xl border border-[#202A32] bg-[#161D26] p-5 sm:p-8"
      >
        {state.mensaje && (
          <p className="rounded-lg border border-[#7CFF6B]/30 bg-[#7CFF6B]/10 p-3 text-sm text-[#7CFF6B]">
            {state.mensaje}
          </p>
        )}

        <CampoFormulario
          etiqueta="Correo electrónico"
          id="correo-login"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="jugador@ejemplo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <CampoFormulario
          etiqueta="Contraseña"
          id="contrasena-login"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Tu contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
          >
            {error}
          </p>
        )}

        <BotonPrimario type="submit" disabled={cargando}>
          {cargando ? 'Ingresando...' : 'Iniciar sesión'}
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
