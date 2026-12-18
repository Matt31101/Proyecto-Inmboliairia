import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import DataError from '../../components/DataError'
import PropertyImage from '../../components/PropertyImage'
import { deleteProperty, getAllProperties } from '../../lib/adminPropertiesApi'
import { formatPrice } from '../../lib/format'
import {
  propertyStatusLabels,
  propertyTypeLabels,
} from '../../lib/propertyLabels'
import { siteConfig } from '../../lib/siteConfig'
import './AdminPage.css'
import './AdminPropertiesPage.css'

function formatAdminDate(value) {
  if (!value) return '—'
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return '—'

  return new Intl.DateTimeFormat(siteConfig.locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

const queryMessages = {
  creada: 'Propiedad publicada correctamente.',
  actualizada: 'Cambios guardados correctamente.',
}

function AdminPropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [list, setList] = useState({ status: 'loading', properties: [] })
  const [reloadToken, setReloadToken] = useState(0)
  const [notice, setNotice] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    let cancelled = false

    getAllProperties()
      .then((properties) => {
        if (cancelled) return
        setList({ status: 'ready', properties })
      })
      .catch(() => {
        if (cancelled) return
        setList({ status: 'error', properties: [] })
      })

    return () => {
      cancelled = true
    }
  }, [reloadToken])

  const queryNotice = searchParams.get('ok')
  const activeNotice =
    notice ??
    (queryMessages[queryNotice]
      ? { type: 'success', text: queryMessages[queryNotice] }
      : null)

  function dismissNotice() {
    setNotice(null)
    if (queryNotice) {
      setSearchParams({}, { replace: true })
    }
  }

  function retryLoad() {
    setList({ status: 'loading', properties: [] })
    setReloadToken((token) => token + 1)
  }

  async function handleDelete(property) {
    const confirmed = window.confirm(
      `¿Eliminar "${property.title}"?\n\nEsta acción no se puede deshacer. Las consultas recibidas se conservarán sin propiedad asociada.`,
    )

    if (!confirmed) return

    setDeletingId(property.id)
    setNotice(null)

    try {
      await deleteProperty(property.id)
      setList((current) => ({
        ...current,
        properties: current.properties.filter(
          (item) => item.id !== property.id,
        ),
      }))
      setNotice({
        type: 'success',
        text: `"${property.title}" se eliminó correctamente.`,
      })
    } catch {
      setNotice({
        type: 'error',
        text: 'No pudimos eliminar la propiedad. Revisa tu sesión e inténtalo de nuevo.',
      })
    } finally {
      setDeletingId(null)
    }
  }

  const properties = list.properties
  const availableCount = properties.filter(
    (property) => property.status === 'disponible',
  ).length

  return (
    <section className="admin-page">
      <header className="admin-page__header">
        <div>
          <p className="eyebrow">Catálogo</p>
          <h1>Propiedades</h1>
          <p className="admin-page__lead">
            Publica, actualiza el estado y retira propiedades. Los cambios se
            reflejan en el sitio público al instante.
          </p>
        </div>

        <Link className="btn btn--primary" to="/admin/propiedades/nueva">
          Publicar propiedad
        </Link>
      </header>

      {activeNotice && (
        <div
          className={`admin-notice admin-notice--${activeNotice.type}`}
          role="status"
        >
          <p>{activeNotice.text}</p>
          <button
            type="button"
            aria-label="Cerrar aviso"
            onClick={dismissNotice}
          >
            ×
          </button>
        </div>
      )}

      {list.status === 'loading' && (
        <div className="admin-loading" role="status">
          <span className="admin-loading__spinner" aria-hidden="true" />
          <p>Cargando propiedades…</p>
        </div>
      )}

      {list.status === 'error' && (
        <DataError
          title="No pudimos cargar las propiedades"
          description="Revisa tu conexión e inténtalo de nuevo. Si el problema continúa, vuelve a iniciar sesión."
          onRetry={retryLoad}
        />
      )}

      {list.status === 'ready' && properties.length === 0 && (
        <div className="admin-empty">
          <h2>Todavía no hay propiedades</h2>
          <p>
            Crea la primera publicación para que aparezca en el catálogo del
            sitio.
          </p>
          <Link className="btn btn--primary" to="/admin/propiedades/nueva">
            Publicar la primera propiedad
          </Link>
        </div>
      )}

      {list.status === 'ready' && properties.length > 0 && (
        <>
          <div className="admin-summary" role="status">
            <span>
              <strong>{properties.length}</strong>{' '}
              {properties.length === 1 ? 'propiedad' : 'propiedades'} en total
            </span>
            <span>
              <strong>{availableCount}</strong>{' '}
              {availableCount === 1 ? 'disponible' : 'disponibles'} en el sitio
            </span>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <caption className="visually-hidden">
                Propiedades publicadas en el panel
              </caption>
              <thead>
                <tr>
                  <th scope="col">Propiedad</th>
                  <th scope="col">Estado</th>
                  <th scope="col">Precio</th>
                  <th scope="col">Publicada</th>
                  <th scope="col">
                    <span className="visually-hidden">Acciones</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {properties.map((property) => (
                  <tr key={property.id}>
                    <td data-label="Propiedad">
                      <div className="admin-property-cell">
                        <PropertyImage
                          src={property.image}
                          alt=""
                          width="80"
                          height="60"
                          sizes="80px"
                          loading="lazy"
                        />
                        <div>
                          <Link
                            className="admin-property-cell__title"
                            to={`/admin/propiedades/${property.id}/editar`}
                          >
                            {property.title}
                          </Link>
                          <p>
                            {propertyTypeLabels[property.propertyType] ??
                              property.propertyType}{' '}
                            · {property.location}
                          </p>
                          <code>{property.slug}</code>
                        </div>
                      </div>
                    </td>

                    <td data-label="Estado">
                      <span
                        className={`status-pill status-pill--${property.status}`}
                      >
                        {propertyStatusLabels[property.status] ??
                          property.status}
                      </span>
                    </td>

                    <td data-label="Precio">
                      <span className="admin-table__price">
                        {formatPrice(
                          property.price,
                          property.operation,
                          property.currency,
                        )}
                      </span>
                    </td>

                    <td data-label="Publicada">
                      <time dateTime={property.createdAt ?? ''}>
                        {formatAdminDate(property.createdAt)}
                      </time>
                    </td>

                    <td data-label="Acciones">
                      <div className="admin-table__actions">
                        {property.status === 'disponible' && (
                          <Link
                            to={`/propiedades/${property.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Ver ficha
                          </Link>
                        )}
                        <Link to={`/admin/propiedades/${property.id}/editar`}>
                          Editar
                        </Link>
                        <button
                          className="admin-table__delete"
                          type="button"
                          onClick={() => handleDelete(property)}
                          disabled={deletingId === property.id}
                        >
                          {deletingId === property.id
                            ? 'Eliminando…'
                            : 'Eliminar'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  )
}

export default AdminPropertiesPage
