import { Link } from 'react-router'
import { useEffect, useState } from 'react'
import { apiRequest } from '../services/api'

type Publicacion = {
  _id: string
  titulo: string
  contenido: string
  videojuego: string
  categoria: string
  imagenes: string[]
  autor: { nombre: string; avatar?: string }
  createdAt: string
}

export default function Inicio() {
  const [posts, setPosts] = useState<Publicacion[]>([])
  const [busqueda, setBusqueda] = useState('')
  const [juego, setJuego] = useState('')
  const [categoria, setCategoria] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    apiRequest<{ publicaciones: Publicacion[] }>('/publicaciones')
      .then(r => setPosts(r.publicaciones))
      .catch(e => setError(e.message))
      .finally(() => setCargando(false))
  }, [])

  const filtrados = posts.filter(p =>
    `${p.titulo} ${p.contenido} ${p.videojuego} ${p.autor?.nombre}`
      .toLowerCase().includes(busqueda.toLowerCase()) &&
    (!juego || p.videojuego === juego) &&
    (!categoria || p.categoria === categoria)
  )

  return (
    <div className="space-y-8">
      <header className="rounded-2xl bg-[#161D26] p-8">
        <span className="text-xs font-bold text-[#7CFF6B]">GAMEPULSE COMMUNITY</span>
        <h1 className="mt-3 text-4xl font-bold">Tu próxima partida <span className="text-[#7CFF6B]">empieza acá.</span></h1>
        <p className="mt-3 text-[#91A3B5]">Compartí partidas y conectá con otros jugadores.</p>
      </header>

      <section className="space-y-5">
        <h2 className="text-2xl font-bold">Comunidad</h2>

        <div className="grid gap-3 sm:grid-cols-3">
          <input value={busqueda} onChange={e => setBusqueda(e.target.value)} placeholder="Buscar..." className="rounded-xl border border-[#303D49] bg-[#161D26] p-3" />
          <select value={juego} onChange={e => setJuego(e.target.value)} className="rounded-xl border border-[#303D49] bg-[#161D26] p-3">
            <option value="">Todos los juegos</option>
            {[...new Set(posts.map(p => p.videojuego))].map(j => <option key={j}>{j}</option>)}
          </select>
          <select value={categoria} onChange={e => setCategoria(e.target.value)} className="rounded-xl border border-[#303D49] bg-[#161D26] p-3">
            <option value="">Todas las categorías</option>
            {['Reseña', 'Captura', 'Buscar compañeros'].map(c => <option key={c}>{c}</option>)}
          </select>
        </div>

        {cargando ? <p>Cargando publicaciones...</p> :
          error ? <p className="text-red-400">{error}</p> :
          filtrados.length === 0 ? <p className="text-[#91A3B5]">No hay publicaciones.</p> :
          filtrados.map(p => (
            <article key={p._id} className="space-y-4 rounded-2xl border border-[#202A32] bg-[#161D26] p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {p.autor?.avatar && <img src={p.autor.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />}
                  <div>
                    <p className="font-semibold">{p.autor?.nombre || 'Usuario'}</p>
                    <p className="text-xs text-[#91A3B5]">{new Date(p.createdAt).toLocaleDateString('es-AR')}</p>
                  </div>
                </div>
                <span className="text-xs text-[#7CFF6B]">{p.categoria}</span>
              </div>
              <p className="text-xs font-bold text-[#7CFF6B]">{p.videojuego}</p>
             <Link to={`/post/${p._id}`} className="text-xl font-bold hover:text-[#7CFF6B]">
                   {p.titulo}
            </Link>
              <p className="whitespace-pre-wrap text-sm text-[#B5C1CC]">{p.contenido}</p>
              {p.imagenes?.[0] && <img src={p.imagenes[0]} alt={p.titulo} className="max-h-[480px] w-full rounded-xl object-cover" />}
            </article>
          ))
        }
      </section>
    </div>
  )
}
