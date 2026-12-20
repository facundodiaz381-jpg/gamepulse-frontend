import { Routes, Route } from 'react-router'
import VerificarEmail from './pages/VerifyEmail'
import EstructuraGeneral from './components/layout'
import Inicio from './pages/Home'
import IniciarSesion from './pages/Login'
import CrearCuenta from './pages/Register'
import PerfilGamer from './pages/Profile'
import DetallePublicacion from './pages/PostDetail'

function Aplicacion() {
  return (
    <Routes>
      <Route element={<EstructuraGeneral />}>
        <Route path="/verify-email" element={<VerificarEmail />} />
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<IniciarSesion />} />
        <Route path="/register" element={<CrearCuenta />} />
        <Route path="/profile" element={<PerfilGamer />} />
        <Route path="/post/:id" element={<DetallePublicacion />} />
      </Route>

      <Route
        path="*"
        element={<h1 className="p-8 text-xl">Esta página no existe.</h1>}
      />
    </Routes>
  )
}

export default Aplicacion

