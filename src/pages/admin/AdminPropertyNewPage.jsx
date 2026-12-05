import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PropertyForm from '../../components/admin/PropertyForm'
import {
  createProperty,
  getPropertySaveErrorMessage,
} from '../../lib/adminPropertiesApi'
import './AdminPage.css'
import './AdminEditorPage.css'

function AdminPropertyNewPage() {
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  async function handleSubmit(values) {
    setIsSubmitting(true)
    setSubmitError('')

    try {
      await createProperty(values)
      navigate('/admin/propiedades?ok=creada', { replace: true })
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
        <p className="eyebrow">Nueva publicación</p>
        <h1>Publicar propiedad</h1>
        <p className="admin-editor__lead">
          Completa la información que verá el público. La propiedad aparecerá
          en el catálogo cuando el estado sea “Disponible”.
        </p>
      </header>

      <PropertyForm
        mode="create"
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        submitError={submitError}
      />
    </section>
  )
}

export default AdminPropertyNewPage
