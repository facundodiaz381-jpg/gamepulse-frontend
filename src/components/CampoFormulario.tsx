
import type { InputHTMLAttributes } from 'react'

type CampoFormularioProps = InputHTMLAttributes<HTMLInputElement> & {
  etiqueta: string
}

export default function CampoFormulario({
  etiqueta,
  id,
  className = '',
  ...propiedades
}: CampoFormularioProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="block text-sm font-medium"
      >
        {etiqueta}
      </label>

      <input
        id={id}
        className={`w-full rounded-lg border border-[#202A32] bg-[#0D1117] px-4 py-3 text-sm text-white outline-none transition focus:border-[#7CFF6B] ${className}`}
        {...propiedades}
      />
    </div>
  )
}
