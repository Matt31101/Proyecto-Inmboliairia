import PagePlaceholder from '../components/PagePlaceholder'
import { useDocumentTitle } from '../lib/useDocumentTitle'

function NotFoundPage() {
  useDocumentTitle('Página no encontrada', { noIndex: true })
  return (
    <PagePlaceholder
      title="No encontramos esta página"
      description="Puede que el enlace esté mal escrito o que la página haya cambiado de lugar."
    />
  )
}

export default NotFoundPage
