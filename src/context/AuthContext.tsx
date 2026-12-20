import {
  createContext, useCallback, useContext, useEffect, useState, type ReactNode
} from 'react'
import { apiRequest } from '../services/api'

export type Usuario = {
  id: string
  nombre: string
  email: string
  avatar: string
  biografia: string
  juegosFavoritos: string[]
  rol: string
}

type UsuarioApi = Partial<Usuario> & {
  id?: string
  _id?: string
}

type AuthContextType = {
  usuario: Usuario | null
  cargando: boolean
  autenticado: boolean
  refrescarSesion: () => Promise<void>
  actualizarUsuario: (datos: Partial<Usuario>) => void
  cerrarSesion: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [cargando, setCargando] = useState(true)

  const refrescarSesion = useCallback(async () => {
    try {
      const r = await apiRequest<{ usuario: UsuarioApi }>('/auth/me')
      const u = r.usuario
      const id = u.id || u._id

      if (!id) throw new Error('No se recibió el identificador del usuario.')

      setUsuario({
        id,
        nombre: u.nombre || '',
        email: u.email || '',
        avatar: u.avatar || '',
        biografia: u.biografia || '',
        juegosFavoritos: u.juegosFavoritos || [],
        rol: u.rol || 'Usuario'
      })
    } catch {
      setUsuario(null)
    } finally {
      setCargando(false)
    }
  }, [])

  function actualizarUsuario(datos: Partial<Usuario>) {
    setUsuario((actual) => actual ? { ...actual, ...datos } : actual)
  }

  async function cerrarSesion() {
    await apiRequest('/auth/logout', { method: 'POST' })
    setUsuario(null)
  }

  useEffect(() => {
    void refrescarSesion()
  }, [refrescarSesion])

  return (
    <AuthContext.Provider value={{
      usuario, cargando, autenticado: usuario !== null,
      refrescarSesion, actualizarUsuario, cerrarSesion
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe utilizarse dentro de AuthProvider.')
  return context
}