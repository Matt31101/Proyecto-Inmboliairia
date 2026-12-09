import PagePlaceholder from '../components/PagePlaceholder'
import { useDocumentTitle } from '../lib/useDocumentTitle'

function NotFoundPage() {
  useDocumentTitle('Página no encontrada', { noIndex: true })
  return (
    <PagePlaceholder
      eyebrow="Error 404"
      title="Página no encontrada"
      description="La dirección que escribiste no existe o la página se movió. Volvé al inicio para seguir explorando propiedades."
    />
  )
}

export default NotFoundPage
