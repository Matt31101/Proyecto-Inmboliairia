import Magnet from '../reactbits/Magnet'
import SpotlightCard from '../reactbits/SpotlightCard'
import Reveal from '../Reveal'
import LeadForm from '../LeadForm'
import { Link } from 'react-router-dom'
import { Mail, Whatsapp } from '../Icons'
import { buildWhatsAppUrl, siteConfig } from '../../lib/siteConfig'
import './HomeContact.css'

function HomeContact() {
  return (
    <section id="contacto" className="section contact">
      <div className="contact__glow" aria-hidden="true" />

      <div className="container contact__inner">
        <Reveal className="contact__copy">
          <span className="eyebrow">06 — Contacto</span>
          <h2 className="contact__title">
            Tu próxima etapa empieza con una buena decisión.
          </h2>
          <p className="contact__lead">
            Contanos qué buscás y en qué zona. Te respondemos con opciones
            concretas, sin hacerte perder tiempo con avisos que no existen.
          </p>

          <div className="contact__actions">
            <Magnet
              padding={80}
              magnetStrength={5}
              maxOffset={8}
              wrapperClassName="contact__magnet"
            >
              <a
                className="btn btn--solid"
                href={buildWhatsAppUrl(
                  `Hola, quiero consultar por una propiedad en ${siteConfig.city}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Whatsapp size={19} />
                Escribinos por WhatsApp
              </a>
            </Magnet>

            <a className="contact__phone" href={`mailto:${siteConfig.email}`}>
              <Mail size={16} />
              {siteConfig.email}
            </a>
          </div>

          <ul className="contact__trust">
            <li>Respuesta en menos de 24 horas</li>
            <li>Atención directa, sin intermediarios</li>
            <li>Visitas coordinadas en un solo día</li>
          </ul>
          <Link className="contact__owner-link" to="/propietarios">
            ¿Tenés una propiedad para ofrecer?
          </Link>
        </Reveal>

        <Reveal delay={100}>
          <SpotlightCard
            className="contact__card"
            theme="dark"
            spotlightColor="rgba(169, 199, 180, 0.85)"
            intensity={0.1}
            spotlightSize={340}
            borderGlow={0.5}
            grain={0.1}
            style={{
              background: 'var(--surface)',
              '--spotlight-card-border': 'var(--line-strong)',
              '--spotlight-card-shadow': 'var(--shadow)',
            }}
          >
            <LeadForm title="Dejanos tus datos" />
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  )
}

export default HomeContact
