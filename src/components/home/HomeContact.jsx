import { Link } from 'react-router-dom'
import LeadForm from '../LeadForm'
import Magnet from '../reactbits/Magnet'
import ShinyText from '../reactbits/ShinyText'
import Reveal from '../Reveal'
import { ArrowUpRight, Mail, Whatsapp } from '../Icons'
import { buildWhatsAppUrl, siteConfig } from '../../lib/siteConfig'
import './HomeContact.css'

function HomeContact() {
  return (
    <section
      id="contacto"
      className="home-section contact"
      data-header-tone="light"
      aria-labelledby="contact-title"
    >
      <div className="container contact__inner">
        <Reveal className="contact__copy">
          <h2 className="home-heading" id="contact-title">
            Contanos qué estás buscando.
          </h2>
          <p className="contact__lead">
            Decinos qué zona te interesa, si querés comprar o alquilar y cuál es tu
            presupuesto. Te respondemos con opciones concretas.
          </p>

          <div className="contact__actions">
            <Magnet
              padding={70}
              magnetStrength={5}
              maxOffset={8}
              wrapperClassName="home-cta-magnet"
            >
              <a
                className="home-cta"
                href={buildWhatsAppUrl(
                  `Hola, quiero consultar por una propiedad en ${siteConfig.city}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="home-cta__label">
                  <Whatsapp size={18} />
                  <ShinyText
                    text="Escribinos por WhatsApp"
                    color="#f1ece6"
                    shineColor="#f6d7b8"
                    speed={1.3}
                    shineWidth={50}
                    trigger="hover"
                  />
                </span>
                <span className="home-cta__arrow" aria-hidden="true">
                  <ArrowUpRight size={19} />
                </span>
              </a>
            </Magnet>
          </div>

          <a className="contact__email" href={`mailto:${siteConfig.email}`}>
            <Mail size={16} />
            {siteConfig.email}
          </a>

          <Link className="contact__owner-link" to="/propietarios">
            Ofrecé tu propiedad
            <ArrowUpRight size={15} />
          </Link>
        </Reveal>

        <Reveal className="contact__card" delay={100}>
          <LeadForm title="Dejanos tu consulta" />
        </Reveal>
      </div>
    </section>
  )
}

export default HomeContact
