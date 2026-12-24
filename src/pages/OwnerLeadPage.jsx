import { Link } from 'react-router-dom'
import LeadForm from '../components/LeadForm'
import Reveal from '../components/Reveal'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import './ContactPage.css'
import './OwnerLeadPage.css'

function OwnerLeadPage() {
  useDocumentTitle('Ofrecer una propiedad', {
    description:
      'Contanos si querés vender o alquilar tu propiedad y coordinamos una visita.',
  })

  return (
    <section className="contact-page owner-page">
      <div className="container contact-page__grid">
        <Reveal className="contact-page__intro">
          <h1>Vendé o alquilá tu propiedad.</h1>
          <p className="contact-page__lead">
            Contanos dónde queda, qué tipo de propiedad es y cuándo te gustaría
            venderla o alquilarla. Te contactamos para coordinar una visita.
          </p>
          <Link className="owner-page__back" to="/propiedades">
            Ver propiedades publicadas
          </Link>
        </Reveal>

        <Reveal className="owner-page__form" delay={100}>
          <SpotlightCard
            className="contact-page__panel"
            theme="light"
            spotlightColor="rgba(181, 101, 58, 0.8)"
            intensity={0.14}
            spotlightSize={360}
            borderGlow={0.5}
            grain={0.05}
            style={{
              background: 'var(--surface)',
              '--spotlight-card-border': 'var(--line)',
              '--spotlight-card-shadow': 'var(--shadow-md)',
            }}
          >
            <LeadForm
              title="Contanos sobre tu propiedad"
              defaultMessage="Hola, quiero ofrecer mi propiedad para vender o alquilar. Zona, tipo de propiedad y operación:"
              submitLabel="Enviar propuesta"
            />
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}

export default OwnerLeadPage
