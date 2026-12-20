import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { apiRequest } from '../services/api'

export type Usuario = {
  id: string
  nombre: string
  email: string
  avatar: string
  rol: string
}

type AuthContextType = {
  usuario: Usuario | null
  cargando: boolean
  autenticado: boolean
  refrescarSesion: () => Promise<void>
  cerrarSesion: () => Promise<void>
}

type AuthProviderProps = {
  children: ReactNode
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: AuthProviderProps) {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [cargando, setCargando] = useState(true)

  const refrescarSesion = useCallback(async () => {
    try {
      const respuesta = await apiRequest<{ usuario: Usuario }>('/auth/me')
      setUsuario(respuesta.usuario)
    } catch {
      setUsuario(null)
    } finally {
      setCargando(false)
    }
  }, [])

  const cerrarSesion = async () => {
    await apiRequest<{ mensaje: string }>('/auth/logout', {
      method: 'POST',
    })

    setUsuario(null)
  }

  useEffect(() => {
    void refrescarSesion()
  }, [refrescarSesion])

  return (
    <AuthContext.Provider
      value={{
        usuario,
        cargando,
        autenticado: usuario !== null,
        refrescarSesion,
        cerrarSesion,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de AuthProvider.')
  }

  return context
}
