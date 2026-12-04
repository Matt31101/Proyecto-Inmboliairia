import PagePlaceholder from '../components/PagePlaceholder'
import WhatsAppLink from '../components/WhatsAppLink'
import { siteConfig } from '../lib/siteConfig'

function ContactPage() {
  return (
    <PagePlaceholder
      eyebrow="Contacto"
      title="Hablemos de tu próxima propiedad"
      description="El formulario completo llegará en la Etapa 9. Mientras tanto, puedes escribirnos directamente por correo o WhatsApp."
    >
      <a className="btn btn--primary" href={`mailto:${siteConfig.email}`}>
        Escribir por correo
      </a>
      <WhatsAppLink message="Hola, me gustaría recibir información sobre una propiedad." />
    </PagePlaceholder>
  )
}

export default ContactPage
