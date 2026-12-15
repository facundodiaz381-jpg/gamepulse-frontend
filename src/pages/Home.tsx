
export default function Inicio() {
  return (
    <div className="space-y-10">

      <section
        aria-labelledby="titulo-presentacion"
        className="overflow-hidden rounded-2xl border border-[#202A32] bg-[#161D26] px-8 py-12 sm:px-12 sm:py-16"
      >
        <div className="max-w-2xl space-y-5">

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#7CFF6B]">
            GAMEPULSE COMMUNITY
          </span>

          <h1
            id="titulo-presentacion"
            className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
          >
            Tu próxima partida
            <span className="block text-[#7CFF6B]">
              empieza acá.
            </span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[#91A3B5]">
            Un espacio para compartir tus partidas, descubrir nuevos
            juegos y conocer a quienes disfrutan del gaming tanto
            como vos.
          </p>

        </div>
      </section>

      <section
        aria-labelledby="titulo-comunidad"
        className="space-y-3"
      >
        <div className="flex items-center justify-between">
          <h2
            id="titulo-comunidad"
            className="text-xl font-semibold tracking-tight"
          >
            Lo que pasa en la comunidad
          </h2>

          <span className="text-sm text-[#7CFF6B]">
            Próximamente
          </span>
        </div>

        <p className="text-sm leading-relaxed text-[#91A3B5]">
          Reseñas, capturas, experiencias y conversaciones de
          jugadores. Todo en un mismo lugar.
        </p>
      </section>

    </div>
  )
}

