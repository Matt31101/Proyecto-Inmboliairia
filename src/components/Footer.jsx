import { Link } from 'react-router-dom'
import { siteConfig } from '../lib/siteConfig'
import './Footer.css'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__name">{siteConfig.name}</p>
          <p className="site-footer__text">{siteConfig.description}</p>
        </div>

        <nav className="site-footer__nav" aria-label="Enlaces del pie de página">
          <h2 className="site-footer__title">Navegación</h2>
          <Link to="/">Inicio</Link>
          <Link to="/propiedades">Propiedades</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>

        <div className="site-footer__contact">
          <h2 className="site-footer__title">Contacto</h2>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <p>{siteConfig.city}</p>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>
          © {currentYear} {siteConfig.name}. Todos los derechos reservados.
        </p>
        <Link className="site-footer__admin" to="/admin/login">
          Acceso administrador
        </Link>
      </div>
    </footer>
  )
}

export default Footer
