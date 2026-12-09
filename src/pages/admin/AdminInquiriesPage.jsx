import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DataError from '../../components/DataError'
import {
  getAllInquiries,
  updateInquiryStatus,
} from '../../lib/inquiriesApi'
import { siteConfig } from '../../lib/siteConfig'
import './AdminPage.css'
import './AdminInquiriesPage.css'

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat(siteConfig.locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

const STATUS_LABELS = {
  nueva: 'Nueva',
  contactada: 'Contactada',
  cerrada: 'Cerrada',
}

const FILTER_OPTIONS = [
  { value: 'todas', label: 'Todas' },
  { value: 'nueva', label: 'Nuevas' },
  { value: 'contactada', label: 'Contactadas' },
  { value: 'cerrada', label: 'Cerradas' },
]

function buildReplyWhatsAppUrl(phone, name, propertyTitle) {
  const digits = String(phone ?? '').replace(/\D/g, '')
  if (digits.length < 6) return null
  const text = propertyTitle
    ? `Hola ${name}, te escribimos desde ${siteConfig.name} por tu consulta sobre "${propertyTitle}".`
    : `Hola ${name}, te escribimos desde ${siteConfig.name} en respuesta a tu consulta.`
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}

function AdminInquiriesPage() {
  const [list, setList] = useState({ status: 'loading', inquiries: [] })
  const [reloadToken, setReloadToken] = useState(0)
  const [notice, setNotice] = useState(null)
  const [updatingId, setUpdatingId] = useState(null)
  const [statusFilter, setStatusFilter] = useState('todas')

  useEffect(() => {
    let cancelled = false

    getAllInquiries()
      .then((inquiries) => {
        if (cancelled) return
        setList({ status: 'ready', inquiries })
      })
      .catch(() => {
        if (cancelled) return
        setList({ status: 'error', inquiries: [] })
      })

    return () => {
      cancelled = true
    }
  }, [reloadToken])

  function retry() {
    setList({ status: 'loading', inquiries: [] })
    setReloadToken((n) => n + 1)
  }

  async function handleStatusChange(inquiry, nextStatus) {
    if (nextStatus === inquiry.status) return
    setUpdatingId(inquiry.id)
    setNotice(null)
    try {
      await updateInquiryStatus(inquiry.id, nextStatus)
      setList((current) => ({
        ...current,
        inquiries: current.inquiries.map((item) =>
          item.id === inquiry.id ? { ...item, status: nextStatus } : item,
        ),
      }))
      setNotice({ type: 'success', text: 'Estado de la consulta actualizado.' })
    } catch (error) {
      setNotice({
        type: 'error',
        text:
          error instanceof Error
            ? error.message
            : 'No pudimos actualizar la consulta.',
      })
    } finally {
      setUpdatingId(null)
    }
  }

  const inquiries = list.inquiries
  const newCount = inquiries.filter((i) => i.status === 'nueva').length
  const filteredInquiries =
    statusFilter === 'todas'
      ? inquiries
      : inquiries.filter((i) => i.status === statusFilter)

  return (
    <section className="admin-page">
      <header className="admin-page__header">
        <div>
          <p className="eyebrow">Interesados</p>
          <h1>Consultas</h1>
          <p className="admin-page__lead">
            Consultas recibidas desde el formulario de contacto. Puedes marcar
            su estado para organizar el seguimiento.
          </p>
        </div>
      </header>

      {notice && (
        <div className={`admin-notice admin-notice--${notice.type}`} role="status">
          <p>{notice.text}</p>
          <button type="button" aria-label="Cerrar aviso" onClick={() => setNotice(null)}>
            ×
          </button>
        </div>
      )}

      {list.status === 'loading' && (
        <div className="admin-loading" role="status">
          <span className="admin-loading__spinner" aria-hidden="true" />
          <p>Cargando consultas…</p>
        </div>
      )}

      {list.status === 'error' && (
        <DataError
          title="No pudimos cargar las consultas"
          description="Revisa tu conexión e inténtalo de nuevo. Si el problema continúa, vuelve a iniciar sesión."
          onRetry={retry}
        />
      )}

      {list.status === 'ready' && inquiries.length === 0 && (
        <div className="admin-empty">
          <h2>Todavía no hay consultas</h2>
          <p>Cuando alguien envíe el formulario de contacto, aparecerá aquí.</p>
        </div>
      )}

      {list.status === 'ready' && inquiries.length > 0 && (
        <>
          <div className="admin-inquiries-toolbar">
            <div className="admin-summary" role="status">
              <span>
                <strong>{inquiries.length}</strong>{' '}
                {inquiries.length === 1 ? 'consulta' : 'consultas'} en total
              </span>
              <span>
                <strong>{newCount}</strong>{' '}
                {newCount === 1 ? 'nueva' : 'nuevas'}
              </span>
            </div>

            <div
              className="admin-inquiries-filters"
              role="group"
              aria-label="Filtrar consultas por estado"
            >
              {FILTER_OPTIONS.map((option) => {
                const count =
                  option.value === 'todas'
                    ? inquiries.length
                    : inquiries.filter((i) => i.status === option.value).length
                const active = statusFilter === option.value

                return (
                  <button
                    key={option.value}
                    type="button"
                    className={`admin-filter-chip${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setStatusFilter(option.value)}
                  >
                    {option.label}
                    <span>{count}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {filteredInquiries.length === 0 ? (
            <div className="admin-empty">
              <h2>No hay consultas en este estado</h2>
              <p>Probá cambiando el filtro para ver las demás consultas.</p>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setStatusFilter('todas')}
              >
                Ver todas
              </button>
            </div>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <caption className="visually-hidden">Consultas recibidas</caption>
                <thead>
                  <tr>
                    <th scope="col">Fecha</th>
                    <th scope="col">Contacto</th>
                    <th scope="col">Propiedad</th>
                    <th scope="col">Mensaje</th>
                    <th scope="col">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInquiries.map((inquiry) => {
                    const waUrl = buildReplyWhatsAppUrl(
                      inquiry.phone,
                      inquiry.name,
                      inquiry.propertyTitle,
                    )

                    return (
                      <tr key={inquiry.id}>
                        <td data-label="Fecha">
                          <time dateTime={inquiry.createdAt ?? ''}>
                            {formatDate(inquiry.createdAt)}
                          </time>
                        </td>
                        <td data-label="Contacto">
                          <div className="admin-inquiry-contact">
                            <strong>{inquiry.name}</strong>
                            <a href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
                            {inquiry.phone &&
                              (waUrl ? (
                                <a
                                  className="admin-inquiry-wa"
                                  href={waUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  {inquiry.phone} · WhatsApp
                                </a>
                              ) : (
                                <span>{inquiry.phone}</span>
                              ))}
                          </div>
                        </td>
                        <td data-label="Propiedad">
                          {inquiry.propertyTitle ? (
                            inquiry.propertySlug ? (
                              <Link
                                className="admin-inquiry-property-link"
                                to={`/propiedades/${inquiry.propertySlug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {inquiry.propertyTitle}
                              </Link>
                            ) : (
                              <span className="admin-inquiry-property">
                                {inquiry.propertyTitle}
                              </span>
                            )
                          ) : (
                            <span className="admin-inquiry-property admin-inquiry-property--muted">
                              Consulta general
                            </span>
                          )}
                        </td>
                        <td data-label="Mensaje">
                          <p className="admin-inquiry-message">
                            {inquiry.message}
                          </p>
                        </td>
                        <td data-label="Estado">
                          <select
                            className={`status-select status-select--${inquiry.status}`}
                            value={inquiry.status}
                            onChange={(e) =>
                              handleStatusChange(inquiry, e.target.value)
                            }
                            disabled={updatingId === inquiry.id}
                            aria-label={`Estado de la consulta de ${inquiry.name}`}
                          >
                            {Object.entries(STATUS_LABELS).map(
                              ([value, label]) => (
                                <option key={value} value={value}>
                                  {label}
                                </option>
                              ),
                            )}
                          </select>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default AdminInquiriesPage
