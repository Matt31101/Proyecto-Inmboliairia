import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import LeadForm from '../components/LeadForm'
import PropertyImage from '../components/PropertyImage'
import Reveal from '../components/Reveal'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import WhatsAppLink from '../components/WhatsAppLink'
import { formatPrice } from '../lib/format'
import { getPropertyBySlug } from '../lib/propertiesApi'
import { isSupabaseConfigured } from '../lib/supabaseClient'
import { siteConfig } from '../lib/siteConfig'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import './ContactPage.css'

function ContactPage() {
  useDocumentTitle('Contacto', {
    description:
      'Escribinos para consultar por una propiedad, coordinar una visita o contarnos qué estás buscando.',
  })
  const [searchParams] = useSearchParams()
  const propertySlug = searchParams.get('propiedad')?.trim() || ''
  const [property, setProperty] = useState(null)

  useEffect(() => {
    let cancelled = false

    if (!propertySlug) return undefined

    getPropertyBySlug(propertySlug)
      .then((data) => {
        if (!cancelled) setProperty(data)
      })
      .catch(() => {
        // Si no se puede cargar la propiedad, el formulario igual funciona.
      })

    return () => {
      cancelled = true
    }
  }, [propertySlug])

  const whatsappMessage = property
    ? `Hola, me interesa la propiedad "${property.title}" en ${property.location}.`
    : 'Hola, me gustaría recibir información sobre una propiedad.'

  const defaultMessage = property
    ? `Hola, me interesa la propiedad "${property.title}" en ${property.location}. Me gustaría recibir más información.`
    : ''

  return (
    <section className="contact-page">
      <div className="container contact-page__grid">
        <Reveal className="contact-page__intro">
          <h1>Hablemos de lo que buscás.</h1>
          <p className="contact-page__lead">
            Contanos qué zona te interesa, si querés comprar o alquilar y qué
            presupuesto tenés. Si es por una propiedad puntual, desde su ficha también
            podés escribirnos.
          </p>

          <ul className="contact-page__channels">
            <li className="contact-page__channel">
              <h2>WhatsApp</h2>
              <p>Para consultas rápidas.</p>
              <WhatsAppLink message={whatsappMessage}>
                Escribir por WhatsApp
              </WhatsAppLink>
            </li>
            <li className="contact-page__channel">
              <h2>Correo</h2>
              <p>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </p>
            </li>
            <li className="contact-page__channel">
              <h2>Zona</h2>
              <p>{siteConfig.city}</p>
            </li>
          </ul>
          <Link className="contact-page__owner-link" to="/propietarios">
            ¿Tenés una propiedad para ofrecer? Contanos
          </Link>
        </Reveal>

        <Reveal delay={100}>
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
          {property ? (
            <div className="contact-page__property">
              <PropertyImage
                className="contact-page__property-thumb"
                src={property.image}
                alt=""
                width="72"
                height="54"
                sizes="72px"
              />
              <div className="contact-page__property-info">
                <span>Consulta por propiedad</span>
                <strong>{property.title}</strong>
                <p className="contact-page__property-meta">
                  {formatPrice(property.price, property.operation, property.currency)}
                </p>
                <p className="contact-page__property-meta">{property.location}</p>
              </div>
              <Link
                className="contact-page__property-link"
                to={`/propiedades/${property.slug}`}
              >
                Ver ficha
              </Link>
            </div>
          ) : null}

          {!isSupabaseConfigured ? (
            <p className="contact-page__alert" role="status">
              La conexión con la base de datos no está configurada. Podés
              escribirnos por WhatsApp o correo mientras tanto.
            </p>
          ) : null}

          <LeadForm
            key={property?.slug ?? 'consulta-general'}
            propertyId={property?.id ?? null}
            defaultMessage={defaultMessage}
            title="Dejanos tu consulta"
            submitLabel="Enviar consulta"
          />
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}

export default ContactPage
