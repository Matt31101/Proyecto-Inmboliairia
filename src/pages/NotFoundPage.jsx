import PagePlaceholder from '../components/PagePlaceholder'

function NotFoundPage() {
  return (
    <PagePlaceholder
      eyebrow="Error 404"
      title="Página no encontrada"
      description="La dirección que has escrito no existe o la página se ha movido. Vuelve al inicio para seguir explorando propiedades."
    />
  )
}

export default NotFoundPage
