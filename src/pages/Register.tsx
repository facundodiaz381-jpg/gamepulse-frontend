
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import CampoFormulario from '../components/CampoFormulario'
import BotonPrimario from '../components/BotonPrimario'
import { apiRequest } from '../services/api'

type RegistroResponse = {
  mensaje: string
  usuario: {
    id: string
    nombre: string
    email: string
    emailVerificado: boolean
  }
}

export default function CrearCuenta() {
  const navigate = useNavigate()

  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  async function manejarRegistro(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (nombre.trim().length < 2 || nombre.trim().length > 60) {
      setError('El nombre debe tener entre 2 y 60 caracteres.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Ingresá un correo electrónico válido.')
      return
    }

    if (password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres.')
      return
    }

    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setCargando(true)

    try {
      const respuesta = await apiRequest<RegistroResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          nombre: nombre.trim(),
          email: email.trim(),
          password,
        }),
      })

      navigate('/verify-email', {
        state: {
          email: respuesta.usuario.email,
          mensaje: respuesta.mensaje,
        },
      })
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No se pudo crear la cuenta. Intentá nuevamente.',
      )
    } finally {
      setCargando(false)
    }
  }

  return (
    <section
      aria-labelledby="titulo-registro"
      className="mx-auto flex min-h-[65vh] w-full max-w-md flex-col justify-center py-8"
    >
      <div className="mb-8 space-y-3 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7CFF6B]">
          GAMEPULSE AI
        </span>

        <h1 id="titulo-registro" className="text-3xl font-bold tracking-tight">
          Tu lugar está acá.
        </h1>

        <p className="text-sm leading-relaxed text-[#91A3B5]">
          Creá tu cuenta y empezá a compartir el mundo gamer con otros jugadores.
        </p>
      </div>

      <form
        onSubmit={manejarRegistro}
        className="space-y-5 rounded-2xl border border-[#202A32] bg-[#161D26] p-5 sm:p-8"
      >
        <CampoFormulario
          etiqueta="Nombre de usuario"
          id="nombre-usuario"
          name="nombre"
          type="text"
          autoComplete="username"
          placeholder="Tu nick gamer"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          maxLength={60}
        />

        <CampoFormulario
          etiqueta="Correo electrónico"
          id="correo-registro"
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
          id="contrasena-registro"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Creá una contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
        />

        <CampoFormulario
          etiqueta="Confirmar contraseña"
          id="confirmar-contrasena"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Repetí tu contraseña"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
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
          {cargando ? 'Creando cuenta...' : 'Crear mi cuenta'}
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


