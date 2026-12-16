
import type { ButtonHTMLAttributes } from 'react'

type BotonPrimarioProps = ButtonHTMLAttributes<HTMLButtonElement>

export default function BotonPrimario({
  children,
  className = '',
  ...propiedades
}: BotonPrimarioProps) {
  return (
    <button
      className={`w-full rounded-lg bg-[#7CFF6B] px-4 py-3 text-sm font-bold text-[#0D1117] transition hover:bg-[#96ff87] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CFF6B] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...propiedades}
    >
      {children}
    </button>
  )
}
