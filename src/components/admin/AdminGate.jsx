import { Link } from 'react-router-dom'
import { siteConfig } from '../../lib/siteConfig'
import './AdminGate.css'

/**
 * Pantalla neutral para estados de carga o configuración del panel.
 * Se usa antes de mostrar cualquier dato privado.
 */
function AdminGate({ title, description, busy = false, children }) {
  return (
    <main className="admin-gate">
      <div className="admin-gate__card">
        <Link className="admin-gate__brand" to="/">
          <img src="/favicon.svg" alt="" width="34" height="34" />
          <span>{siteConfig.name}</span>
        </Link>

        <p className="eyebrow">Panel privado</p>
        <h1>{title}</h1>
        <p className="admin-gate__text" role={busy ? 'status' : undefined}>
          {description}
        </p>

        {busy && <span className="admin-gate__spinner" aria-hidden="true" />}

        {children && <div className="admin-gate__actions">{children}</div>}
      </div>
    </main>
  )
}

export default AdminGate
