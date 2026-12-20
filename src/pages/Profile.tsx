
import { useEffect, useState, type FormEvent } from 'react'
import { apiRequest } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function PerfilGamer() {
  const { usuario, actualizarUsuario } = useAuth()
  const [nombre, setNombre] = useState('')
  const [biografia, setBiografia] = useState('')
  const [avatar, setAvatar] = useState('')
  const [juegos, setJuegos] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!usuario) return
    setNombre(usuario.nombre)
    setBiografia(usuario.biografia)
    setAvatar(usuario.avatar)
    setJuegos(usuario.juegosFavoritos.join(', '))
  }, [usuario])

  async function guardarPerfil(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setGuardando(true)
    setMensaje('')
    setError('')

    try {
      const juegosFavoritos = juegos
        .split(',')
        .map((juego) => juego.trim())
        .filter(Boolean)

      if (juegosFavoritos.length > 10) {
        throw new Error('Podés agregar hasta 10 juegos favoritos.')
      }

      const r = await apiRequest<{
        mensaje: string
        usuario: {
          nombre: string
          avatar: string
          biografia: string
          juegosFavoritos: string[]
        }
      }>('/auth/perfil', {
        method: 'PUT',
        body: JSON.stringify({
          nombre,
          biografia,
          avatar,
          juegosFavoritos
        })
      })

      actualizarUsuario(r.usuario)
      setMensaje(r.mensaje)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar el perfil.')
    } finally {
      setGuardando(false)
    }
  }

  if (!usuario) {
    return <p className="text-[#91A3B5]">Iniciá sesión para ver tu perfil.</p>
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-[#202A32] bg-[#161D26] p-6 sm:p-8">
        <div className="flex items-center gap-5">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#7CFF6B] bg-[#202A32] text-3xl font-bold text-[#7CFF6B]">
            {avatar ? (
              <img src={avatar} alt="Avatar" className="h-full w-full object-cover" />
            ) : (
              nombre.slice(0, 2).toUpperCase()
            )}
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7CFF6B]">
              PERFIL GAMER
            </span>
            <h1 className="text-3xl font-bold">{usuario.nombre}</h1>
            <p className="text-sm text-[#91A3B5]">{usuario.email}</p>
            <span className="inline-block rounded-full border border-[#7CFF6B]/30 px-3 py-1 text-xs font-semibold text-[#7CFF6B]">
              {usuario.rol}
            </span>
          </div>
        </div>
      </section>

      <form onSubmit={guardarPerfil} className="space-y-6 rounded-2xl border border-[#202A32] bg-[#161D26] p-6">
        <div>
          <h2 className="text-xl font-semibold">Editar perfil</h2>
          <p className="mt-1 text-sm text-[#91A3B5]">
            Personalizá tu identidad en GamePulse AI.
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Nombre de usuario</label>
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            maxLength={60}
            required
            className="w-full rounded-lg border border-[#202A32] bg-[#0D1117] px-4 py-3 outline-none focus:border-[#7CFF6B]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Biografía</label>
          <textarea
            value={biografia}
            onChange={(e) => setBiografia(e.target.value)}
            maxLength={300}
            rows={4}
            placeholder="Contale a la comunidad quién sos..."
            className="w-full resize-none rounded-lg border border-[#202A32] bg-[#0D1117] px-4 py-3 outline-none focus:border-[#7CFF6B]"
          />
          <p className="text-right text-xs text-[#91A3B5]">
            {biografia.length}/300
          </p>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">URL del avatar</label>
          <input
            type="url"
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
            placeholder="https://..."
            className="w-full rounded-lg border border-[#202A32] bg-[#0D1117] px-4 py-3 outline-none focus:border-[#7CFF6B]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Juegos favoritos</label>
          <input
            value={juegos}
            onChange={(e) => setJuegos(e.target.value)}
            placeholder="Counter-Strike 2, Valorant, Minecraft"
            className="w-full rounded-lg border border-[#202A32] bg-[#0D1117] px-4 py-3 outline-none focus:border-[#7CFF6B]"
          />
          <p className="text-xs text-[#91A3B5]">
            Separá los juegos con comas. Máximo 10.
          </p>
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}
        {mensaje && <p className="text-sm text-[#7CFF6B]">{mensaje}</p>}

        <button
          type="submit"
          disabled={guardando}
          className="rounded-lg bg-[#7CFF6B] px-6 py-3 font-bold text-[#0D1117] transition hover:brightness-110 disabled:opacity-50"
        >
          {guardando ? 'Guardando...' : 'Guardar cambios'}
        </button>
      </form>
    </div>
  )
}
