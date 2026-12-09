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
      'Contanos si querés vender o alquilar tu propiedad y coordinamos una conversación.',
  })

  return (
    <section className="contact-page owner-page">
      <div className="container contact-page__grid">
        <Reveal className="contact-page__intro">
          <p className="eyebrow">Para propietarios</p>
          <h1>Tu propiedad, en buenas manos.</h1>
          <p className="contact-page__lead">
            Contanos si querés vender o alquilar. Revisamos la información y te
            contactamos para conversar sobre los próximos pasos.
          </p>
          <ul className="contact-page__channels owner-page__notes">
            <li className="contact-page__channel">
              <h2>Venta o alquiler</h2>
              <p>Indicá qué tipo de operación te interesa.</p>
            </li>
            <li className="contact-page__channel">
              <h2>Zona y tipo</h2>
              <p>Con el barrio y el tipo de propiedad podemos orientarnos mejor.</p>
            </li>
            <li className="contact-page__channel">
              <h2>Contacto directo</h2>
              <p>Te respondemos al correo o teléfono que nos dejes.</p>
            </li>
          </ul>
          <Link className="owner-page__back" to="/propiedades">
            Ver propiedades publicadas
          </Link>
        </Reveal>

        <Reveal className="owner-page__form" delay={100}>
          <SpotlightCard
            className="contact-page__panel"
            theme="dark"
            spotlightColor="rgba(169, 199, 180, 0.85)"
            intensity={0.09}
            spotlightSize={360}
            borderGlow={0.45}
            grain={0.08}
            style={{
              background: 'linear-gradient(180deg, var(--surface-2), var(--surface))',
              '--spotlight-card-border': 'var(--line)',
              '--spotlight-card-shadow': 'var(--shadow)',
            }}
          >
            <LeadForm
              title="Contanos sobre tu propiedad"
              defaultMessage="Quiero ofrecer mi propiedad para vender o alquilar. Zona y tipo de propiedad:"
              submitLabel="Enviar propuesta"
            />
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}

export default OwnerLeadPage
