
import { useCallback, useEffect, useState, type ComponentProps } from 'react'
import { Link, useParams } from 'react-router'
import { apiRequest } from '../services/api'
import { useAuth } from '../context/AuthContext'

type Autor = { _id: string; nombre: string; avatar?: string }
type Publicacion = {
  _id: string; titulo: string; contenido: string; videojuego: string
  categoria: string; imagenes: string[]; autor: Autor; createdAt: string
}
type Comentario = {
  _id: string; contenido: string; autor: Autor | string; createdAt: string
}
type RespuestaComentarios = {
  comentarios: Comentario[]; total: number; totalPaginas: number
}
type FormularioEvento = Parameters<NonNullable<ComponentProps<'form'>['onSubmit']>>[0]

const mensajeError = (e: unknown, fallback: string) =>
  e instanceof Error ? e.message : fallback

export default function DetallePublicacion() {
  const { id } = useParams()
  const { usuario, autenticado } = useAuth()
  const [post, setPost] = useState<Publicacion | null>(null)
  const [comentarios, setComentarios] = useState<Comentario[]>([])
  const [total, setTotal] = useState(0)
  const [pagina, setPagina] = useState(1)
  const [totalPaginas, setTotalPaginas] = useState(1)
  const [contenido, setContenido] = useState('')
  const [edicion, setEdicion] = useState('')
  const [editando, setEditando] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(true)
  const [cargandoComentarios, setCargandoComentarios] = useState(false)
  const [enviando, setEnviando] = useState(false)

  const cargarComentarios = useCallback(async () => {
    if (!id) return
    setCargandoComentarios(true)
    try {
      const r = await apiRequest<RespuestaComentarios>(`/comentarios/${id}?pagina=${pagina}`)
      setComentarios(r.comentarios)
      setTotal(r.total)
      setTotalPaginas(Math.max(1, r.totalPaginas))
    } finally {
      setCargandoComentarios(false)
    }
  }, [id, pagina])

  useEffect(() => {
    if (!id) return
    setCargando(true)
    apiRequest<{ publicacion: Publicacion }>(`/publicaciones/${id}`)
      .then(r => setPost(r.publicacion))
      .catch(e => setError(mensajeError(e, 'No se pudo cargar la publicación.')))
      .finally(() => setCargando(false))
  }, [id])

  useEffect(() => {
    void cargarComentarios().catch(e => setError(mensajeError(e, 'No se pudieron cargar los comentarios.')))
  }, [cargarComentarios])

  async function crearComentario(e: FormularioEvento) {
    e.preventDefault()
    if (!id || !contenido.trim() || enviando) return
    setEnviando(true)
    try {
      await apiRequest(`/comentarios/${id}`, {
        method: 'POST', body: JSON.stringify({ contenido: contenido.trim() })
      })
      setContenido('')
      setError('')
      if (pagina !== 1) setPagina(1)
      else await cargarComentarios()
    } catch (e) {
      setError(mensajeError(e, 'No se pudo crear el comentario.'))
    } finally {
      setEnviando(false)
    }
  }

  async function guardarEdicion(e: FormularioEvento, comentarioId: string) {
    e.preventDefault()
    if (!edicion.trim()) return
    try {
      await apiRequest(`/comentarios/${comentarioId}`, {
        method: 'PUT', body: JSON.stringify({ contenido: edicion.trim() })
      })
      setEditando('')
      setError('')
      await cargarComentarios()
    } catch (e) {
      setError(mensajeError(e, 'No se pudo editar el comentario.'))
    }
  }

  async function eliminarComentario(comentarioId: string) {
    if (!window.confirm('¿Eliminar este comentario?')) return
    try {
      await apiRequest(`/comentarios/${comentarioId}`, { method: 'DELETE' })
      setError('')
      if (comentarios.length === 1 && pagina > 1) setPagina(p => p - 1)
      else await cargarComentarios()
    } catch (e) {
      setError(mensajeError(e, 'No se pudo eliminar el comentario.'))
    }
  }

  if (cargando) return <p>Cargando publicación...</p>
  if (!post) return <p className="text-red-400">{error || 'Publicación no encontrada.'}</p>

  const puedeModerar = ['Admin', 'Moderador'].includes(usuario?.rol || '')

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link to="/" className="text-sm text-[#7CFF6B]">← Volver al feed</Link>

      <article className="space-y-5 rounded-2xl border border-[#202A32] bg-[#161D26] p-6">
        <div className="flex items-center gap-3">
          {post.autor?.avatar && <img src={post.autor.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />}
          <div>
            <p className="font-semibold">{post.autor?.nombre || 'Usuario'}</p>
            <p className="text-xs text-[#91A3B5]">{new Date(post.createdAt).toLocaleString('es-AR')}</p>
          </div>
        </div>
        <span className="text-xs font-bold text-[#7CFF6B]">{post.videojuego} · {post.categoria}</span>
        <h1 className="text-3xl font-bold">{post.titulo}</h1>
        <p className="whitespace-pre-wrap leading-relaxed text-[#B5C1CC]">{post.contenido}</p>
        {post.imagenes?.map((img, i) => <img key={i} src={img} alt={`Imagen ${i + 1}`} className="w-full rounded-xl object-cover" />)}
      </article>

      <section className="space-y-5">
        <h2 className="text-xl font-bold">Comentarios ({total})</h2>

        {autenticado ? (
          <form onSubmit={crearComentario} className="space-y-3">
            <textarea required value={contenido} onChange={e => setContenido(e.target.value)} maxLength={1000} placeholder="Escribí tu comentario..." className="w-full rounded-xl border border-[#303D49] bg-[#161D26] p-3" />
            <button disabled={!contenido.trim() || enviando} className="rounded-xl bg-[#7CFF6B] px-5 py-2 font-bold text-[#0D1117] disabled:opacity-50">
              {enviando ? 'Publicando...' : 'Comentar'}
            </button>
          </form>
        ) : (
          <p className="text-sm text-[#91A3B5]"><Link to="/login" className="text-[#7CFF6B]">Iniciá sesión</Link> para comentar.</p>
        )}

        {error && <p className="text-sm text-red-400">{error}</p>}
        {cargandoComentarios && <p className="text-sm text-[#91A3B5]">Cargando comentarios...</p>}

        {comentarios.map(c => {
          const autor = typeof c.autor === 'string' ? null : c.autor
          const propio = usuario?.id === (autor?._id || c.autor)

          return (
            <article key={c._id} className="space-y-3 rounded-xl border border-[#202A32] bg-[#161D26] p-4">
              <div className="flex justify-between gap-3">
                <div>
                  <p className="font-semibold">{autor?.nombre || 'Usuario'}</p>
                  <p className="text-xs text-[#91A3B5]">{new Date(c.createdAt).toLocaleString('es-AR')}</p>
                </div>
                {(propio || puedeModerar) && (
                  <div className="flex gap-3 text-xs">
                    {propio && <button type="button" onClick={() => { setEditando(c._id); setEdicion(c.contenido) }} className="text-[#7CFF6B]">Editar</button>}
                    <button type="button" onClick={() => eliminarComentario(c._id)} className="text-red-400">Eliminar</button>
                  </div>
                )}
              </div>

              {editando === c._id ? (
                <form onSubmit={e => guardarEdicion(e, c._id)} className="space-y-2">
                  <textarea required value={edicion} onChange={e => setEdicion(e.target.value)} maxLength={1000} className="w-full rounded-xl bg-[#0D1117] p-3" />
                  <button disabled={!edicion.trim()} className="text-sm text-[#7CFF6B]">Guardar</button>
                  <button type="button" onClick={() => setEditando('')} className="ml-4 text-sm text-[#91A3B5]">Cancelar</button>
                </form>
              ) : (
                <p className="whitespace-pre-wrap text-sm text-[#B5C1CC]">{c.contenido}</p>
              )}
            </article>
          )
        })}

        <div className="flex items-center justify-between">
          <button disabled={pagina <= 1 || cargandoComentarios} onClick={() => setPagina(p => p - 1)} className="text-sm text-[#7CFF6B] disabled:opacity-30">Anterior</button>
          <span className="text-xs text-[#91A3B5]">Página {pagina} de {totalPaginas}</span>
          <button disabled={pagina >= totalPaginas || cargandoComentarios} onClick={() => setPagina(p => p + 1)} className="text-sm text-[#7CFF6B] disabled:opacity-30">Siguiente</button>
        </div>
      </section>
    </div>
  )
}
