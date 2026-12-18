import { Link, useLocation } from 'react-router-dom'
import { Mail, Pin, Whatsapp } from './Icons'
import DotWordmark from './DotWordmark'
import { buildWhatsAppUrl, siteConfig } from '../lib/siteConfig'
import './Footer.css'

const currentYear = new Date().getFullYear()

function Footer() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <footer className="footer" data-header-tone="dark">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link className="brand" to="/" aria-label={`${siteConfig.name}, ir al inicio`}>
              {siteConfig.name}
              <span className="brand__dot" aria-hidden="true" />
            </Link>
            <p>{siteConfig.description}</p>
            <span className="footer__city">{siteConfig.city}</span>
          </div>

          <nav className="footer__col" aria-label="Navegación del pie">
            <h3>Navegación</h3>
            <Link to="/">Inicio</Link>
            <Link to="/propiedades">Propiedades</Link>
            <Link to="/contacto">Contacto</Link>
            <Link to="/propietarios">Ofrecer una propiedad</Link>
          </nav>

          <div className="footer__col">
            <h3>Contacto</h3>
            <a href={`mailto:${siteConfig.email}`}>
              <Mail size={15} />
              {siteConfig.email}
            </a>
            <a
              href={buildWhatsAppUrl('Hola, me gustaría recibir información sobre una propiedad.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Whatsapp size={15} />
              WhatsApp
            </a>
            <span className="footer__text">
              <Pin size={15} />
              {siteConfig.city}
            </span>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {currentYear} {siteConfig.name}. Todos los derechos reservados.
          </span>
          <span className="footer__bottom-links">
            <Link to="/admin/login">Acceso administrador</Link>
            <span aria-hidden="true">·</span>
            <span>Diseñado en {siteConfig.city}</span>
          </span>
        </div>

        {isHome ? (
          <DotWordmark
            text={siteConfig.name}
            className="footer__word"
            color="#f1ece6"
          />
        ) : (
          <div className="footer__word" aria-hidden="true">
            {siteConfig.name}
          </div>
        )}
      </div>
    </footer>
  )
}

export default Footer
