
import { useParams } from 'react-router'

export default function DetallePublicacion() {
  const { id } = useParams()

  return (
    <div className="mx-auto max-w-4xl space-y-8">

      {/* Información de la publicación */}
      <article className="space-y-6 rounded-2xl border border-[#202A32] bg-[#161D26] p-6 sm:p-8">

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7CFF6B]">
            PUBLICACIÓN GAMER
          </span>

          <h1 className="text-3xl font-bold tracking-tight">
            Título de la publicación
          </h1>

          <p className="text-sm text-[#91A3B5]">
            Publicado por Nombre del jugador · Counter-Strike 2
          </p>
        </div>

        <div className="rounded-xl border border-[#202A32] bg-[#0D1117] p-5">
          <p className="leading-relaxed text-[#C4CDD5]">
            Este espacio contiene el texto de la publicación. Los jugadores
            podrán compartir reseñas, experiencias, capturas y opiniones
            sobre sus videojuegos favoritos.
          </p>
        </div>

        <p className="text-xs text-[#91A3B5]">
          Identificador de publicación: {id}
        </p>

      </article>

      {/* Sección de comentarios */}
      <section
        aria-labelledby="titulo-comentarios"
        className="space-y-5"
      >
        <div className="flex items-center justify-between">
          <h2 id="titulo-comentarios" className="text-xl font-semibold">
            Comentarios
          </h2>

          <span className="text-sm text-[#91A3B5]">
            0 comentarios
          </span>
        </div>

        <form className="space-y-3 rounded-xl border border-[#202A32] bg-[#161D26] p-5">

          <label
            htmlFor="nuevo-comentario"
            className="block text-sm font-medium"
          >
            Sumate a la conversación
          </label>

          <textarea
            id="nuevo-comentario"
            name="comentario"
            rows={4}
            placeholder="¿Qué opinás sobre esta publicación?"
            className="w-full resize-y rounded-lg border border-[#202A32] bg-[#0D1117] px-4 py-3 text-sm text-white outline-none transition focus:border-[#7CFF6B]"
          />

          <button
            type="submit"
            className="rounded-lg bg-[#7CFF6B] px-5 py-3 text-sm font-bold text-[#0D1117] transition hover:bg-[#96ff87]"
          >
            Publicar comentario
          </button>

        </form>

        <div className="rounded-xl border border-[#202A32] bg-[#161D26] p-6">
          <p className="text-sm text-[#91A3B5]">
            Todavía no hay comentarios. ¡Sé el primero en participar!
          </p>
        </div>

      </section>

    </div>
  )
}
