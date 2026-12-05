import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import DataError from '../../components/DataError'
import PropertyForm from '../../components/admin/PropertyForm'
import {
  getPropertyById,
  getPropertySaveErrorMessage,
  updateProperty,
} from '../../lib/adminPropertiesApi'
import './AdminPage.css'
import './AdminEditorPage.css'

function AdminPropertyEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isNumericId = /^\d+$/.test(id ?? '')

  const [result, setResult] = useState({
    id: null,
    status: 'loading',
    property: null,
  })
  const [reloadToken, setReloadToken] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  // Si el id cambia, se muestra carga hasta recibir su resultado.
  const current = isNumericId
    ? result.id === id
      ? result
      : { status: 'loading', property: null }
    : { status: 'ready', property: null }

  useEffect(() => {
    if (!isNumericId) return undefined

    let cancelled = false

    getPropertyById(id)
      .then((property) => {
        if (cancelled) return
        setResult({ id, status: 'ready', property })
      })
      .catch(() => {
        if (cancelled) return
        setResult({ id, status: 'error', property: null })
      })

    return () => {
      cancelled = true
    }
  }, [id, isNumericId, reloadToken])

  function retryLoad() {
    setResult({ id, status: 'loading', property: null })
    setReloadToken((token) => token + 1)
  }

  async function handleSubmit(values) {
    setIsSubmitting(true)
    setSubmitError('')

    try {
      await updateProperty(id, values)
      navigate('/admin/propiedades?ok=actualizada', { replace: true })
    } catch (error) {
      setSubmitError(getPropertySaveErrorMessage(error))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="admin-page admin-editor">
      <header className="admin-editor__header">
        <Link className="admin-editor__back" to="/admin/propiedades">
          <span aria-hidden="true">←</span> Volver a propiedades
        </Link>
        <p className="eyebrow">Editar publicación</p>
        <h1>{current.property?.title ?? 'Editar propiedad'}</h1>
        <p className="admin-editor__lead">
          Los cambios se guardan en la base de datos. Si cambias la dirección
          web (slug), la ficha pública tendrá una dirección nueva.
        </p>
      </header>

      {current.status === 'loading' && (
        <div className="admin-editor__panel" role="status">
          <h2>Cargando propiedad</h2>
          <p>Estamos consultando sus datos más recientes.</p>
        </div>
      )}

      {current.status === 'error' && (
        <DataError
          title="No pudimos cargar esta propiedad"
          description="Revisa tu conexión e inténtalo de nuevo. Si el problema continúa, vuelve a iniciar sesión."
          onRetry={retryLoad}
        />
      )}

      {current.status === 'ready' && !current.property && (
        <div className="admin-editor__panel">
          <h2>No encontramos esta propiedad</h2>
          <p>
            Puede que se haya eliminado en otra pestaña o que la dirección no
            sea correcta.
          </p>
          <Link className="btn btn--primary" to="/admin/propiedades">
            Volver a propiedades
          </Link>
        </div>
      )}

      {current.status === 'ready' && current.property && (
        <PropertyForm
          key={current.property.id}
          mode="edit"
          initialProperty={current.property}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitError={submitError}
        />
      )}
    </section>
  )
}

export default AdminPropertyEditPage
