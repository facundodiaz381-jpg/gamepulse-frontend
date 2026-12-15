
export default function PerfilGamer() {
  return (
    <div className="space-y-8">

      {/* Encabezado del perfil */}
      <section
        aria-labelledby="titulo-perfil"
        className="rounded-2xl border border-[#202A32] bg-[#161D26] p-6 sm:p-8"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

          <div
            aria-label="Avatar del jugador"
            className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#7CFF6B] bg-[#202A32] text-3xl font-bold text-[#7CFF6B]"
          >
            GP
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7CFF6B]">
              PERFIL GAMER
            </span>

            <h1
              id="titulo-perfil"
              className="text-3xl font-bold tracking-tight"
            >
              Nombre del jugador
            </h1>

            <p className="text-sm text-[#91A3B5]">
              Miembro de la comunidad GamePulse AI
            </p>

            <span className="inline-block rounded-full border border-[#7CFF6B]/30 px-3 py-1 text-xs font-semibold text-[#7CFF6B]">
              Usuario
            </span>
          </div>

        </div>
      </section>

      {/* Información personal */}
      <section
        aria-labelledby="titulo-biografia"
        className="space-y-3"
      >
        <h2 id="titulo-biografia" className="text-xl font-semibold">
          Sobre mí
        </h2>

        <p className="max-w-2xl leading-relaxed text-[#91A3B5]">
          Todavía no agregaste una descripción. Este espacio será tuyo
          para contarle a la comunidad qué tipo de jugador sos.
        </p>
      </section>

      {/* Juegos favoritos */}
      <section
        aria-labelledby="titulo-juegos"
        className="space-y-4"
      >
        <h2 id="titulo-juegos" className="text-xl font-semibold">
          Mis juegos favoritos
        </h2>

        <div className="flex flex-wrap gap-3">
          {['Counter-Strike 2', 'Valorant', 'Minecraft'].map((juego) => (
            <span
              key={juego}
              className="rounded-lg border border-[#202A32] bg-[#161D26] px-4 py-2 text-sm text-[#91A3B5]"
            >
              {juego}
            </span>
          ))}
        </div>
      </section>

      {/* Actividad */}
      <section
        aria-labelledby="titulo-actividad"
        className="space-y-3"
      >
        <h2 id="titulo-actividad" className="text-xl font-semibold">
          Actividad reciente
        </h2>

        <div className="rounded-xl border border-[#202A32] bg-[#161D26] p-6">
          <p className="text-sm text-[#91A3B5]">
            Todavía no hay publicaciones para mostrar.
          </p>
        </div>
      </section>

    </div>
  )
}
