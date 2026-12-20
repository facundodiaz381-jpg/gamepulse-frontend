
import { useState, type ComponentProps } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import CampoFormulario from '../components/CampoFormulario'
import BotonPrimario from '../components/BotonPrimario'
import { apiRequest } from '../services/api'

type LocationState = {
  email?: string
  mensaje?: string
}

type FormularioEvento = Parameters<
  NonNullable<ComponentProps<'form'>['onSubmit']>
>[0]

export default function VerificarEmail() {
  const location = useLocation()
  const navigate = useNavigate()
  const state = (location.state || {}) as LocationState

  const [email, setEmail] = useState(state.email || '')
  const [codigo, setCodigo] = useState('')
  const [error, setError] = useState('')
  const [mensaje, setMensaje] = useState(state.mensaje || '')
  const [cargando, setCargando] = useState(false)

  async function manejarVerificacion(event: FormularioEvento) {
    event.preventDefault()
    setError('')
    setMensaje('')

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Ingresá un correo electrónico válido.')
      return
    }

    if (!/^\d{6}$/.test(codigo)) {
      setError('El código debe tener exactamente 6 números.')
      return
    }

    setCargando(true)

    try {
      const respuesta = await apiRequest<{ mensaje: string }>(
        '/auth/verificar-email',
        {
          method: 'POST',
          body: JSON.stringify({
            email: email.trim(),
            codigo,
          }),
        },
      )

      navigate('/login', {
        state: { mensaje: respuesta.mensaje },
      })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo verificar el correo.',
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
          Verificá tu correo.
        </h1>

        <p className="text-sm leading-relaxed text-[#91A3B5]">
          Te enviamos un código de seis dígitos. Ingresalo para activar tu cuenta.
        </p>
      </div>

      <form
        onSubmit={manejarVerificacion}
        className="space-y-5 rounded-2xl border border-[#202A32] bg-[#161D26] p-5 sm:p-8"
      >
        <CampoFormulario
          etiqueta="Correo electrónico"
          id="correo-verificacion"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="jugador@ejemplo.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <CampoFormulario
          etiqueta="Código de verificación"
          id="codigo-verificacion"
          name="codigo"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="123456"
          value={codigo}
          onChange={(e) =>
            setCodigo(e.target.value.replace(/\D/g, '').slice(0, 6))
          }
          required
          maxLength={6}
        />

        {mensaje && (
          <p className="text-sm text-[#7CFF6B]">{mensaje}</p>
        )}

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400"
          >
            {error}
          </p>
        )}

        <BotonPrimario type="submit" disabled={cargando}>
          {cargando ? 'Verificando...' : 'Verificar cuenta'}
        </BotonPrimario>

        <p className="text-center text-sm text-[#91A3B5]">
          ¿Ya verificaste tu cuenta?{' '}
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
