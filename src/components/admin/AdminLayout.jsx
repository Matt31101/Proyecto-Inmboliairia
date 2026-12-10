import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/auth-context'
import { siteConfig } from '../../lib/siteConfig'
import { publicUrl } from '../../lib/publicUrl'
import { useDocumentTitle } from '../../lib/useDocumentTitle'
import './AdminLayout.css'

function AdminLayout() {
  useDocumentTitle('AdministraciÃ³n', {
    description: 'Panel privado de administraciÃ³n de propiedades y consultas.',
    noIndex: true,
  })
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [isSigningOut, setIsSigningOut] = useState(false)

  async function handleSignOut() {
    setIsSigningOut(true)

    try {
      await signOut()
      navigate('/admin/login', { replace: true })
    } finally {
      setIsSigningOut(false)
    }
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar__top">
          <Link className="admin-sidebar__brand" to="/admin/propiedades">
            <img src={publicUrl('/favicon.svg')} alt="" width="34" height="34" />
            <span>{siteConfig.name}</span>
          </Link>
          <p className="admin-sidebar__label">Panel de administraciÃ³n</p>
        </div>

        <nav className="admin-sidebar__nav" aria-label="NavegaciÃ³n del panel">
          <NavLink
            to="/admin/propiedades"
            className={({ isActive }) =>
              `admin-sidebar__link${isActive ? ' is-active' : ''}`
            }
          >
            Propiedades
          </NavLink>
          <NavLink
            to="/admin/consultas"
            className={({ isActive }) =>
              `admin-sidebar__link${isActive ? ' is-active' : ''}`
            }
          >
            Consultas
          </NavLink>
        </nav>

        <div className="admin-sidebar__footer">
          <Link
            className="admin-sidebar__site"
            to="/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver sitio pÃºblico <span aria-hidden="true">â†—</span>
          </Link>

          <p className="admin-sidebar__user" title={user?.email ?? ''}>
            {user?.email}
          </p>

          <button
            className="admin-sidebar__logout"
            type="button"
            onClick={handleSignOut}
            disabled={isSigningOut}
          >
            {isSigningOut ? 'Cerrando sesiÃ³nâ€¦' : 'Cerrar sesiÃ³n'}
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  )
}

export default AdminLayout
