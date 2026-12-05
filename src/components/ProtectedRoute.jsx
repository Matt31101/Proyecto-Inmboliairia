import { Link, Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/auth-context'
import AdminGate from './admin/AdminGate'

/**
 * Protege todas las rutas del panel.
 * No basta con ocultar enlaces: sin sesión de administrador no se
 * renderiza ninguna página privada.
 */
function ProtectedRoute() {
  const { status, isAdmin, error } = useAuth()
  const location = useLocation()

  if (status === 'loading') {
    return (
      <AdminGate
        title="Comprobando sesión"
        description="Estamos verificando que tu cuenta tenga acceso al panel."
        busy
      />
    )
  }

  if (status === 'disabled') {
    return (
      <AdminGate
        title="Supabase no está configurado"
        description="Faltan las variables de entorno. Revisa .env.local y reinicia el servidor de desarrollo."
      >
        <Link className="btn btn--primary" to="/">
          Volver al sitio
        </Link>
      </AdminGate>
    )
  }

  if (status === 'error') {
    return (
      <AdminGate
        title="No pudimos comprobar tu sesión"
        description={error ?? 'Recarga la página e inténtalo de nuevo.'}
      >
        <button
          className="btn btn--primary"
          type="button"
          onClick={() => window.location.reload()}
        >
          Recargar
        </button>
      </AdminGate>
    )
  }

  if (!isAdmin) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname }}
      />
    )
  }

  return <Outlet />
}

export default ProtectedRoute
