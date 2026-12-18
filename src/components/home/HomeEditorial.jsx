import Reveal from '../Reveal'
import { ArrowUpRight } from '../Icons'
import { publicUrl } from '../../lib/publicUrl'
import { buildWhatsAppUrl, siteConfig } from '../../lib/siteConfig'
import './HomeEditorial.css'

function HomeEditorial() {
  return (
    <section
      className="home-cta-section"
      data-header-tone="dark"
      aria-labelledby="home-cta-title"
    >
      <img
        className="home-cta-section__bg"
        src={publicUrl('/images/casa-blanca.jpg')}
        alt=""
        width="1600"
        height="1067"
        loading="lazy"
      />
      <div className="home-cta-section__shade" aria-hidden="true" />

      <div className="container home-cta-section__inner">
        <Reveal>
          <h2 id="home-cta-title">Tu próxima etapa empieza con una buena decisión.</h2>
          <p>
            Contanos qué buscás y te acompañamos a encontrarlo, con atención directa de
            principio a fin.
          </p>
          <div className="home-cta-section__actions">
            <a
              className="home-cta home-cta--light"
              href={buildWhatsAppUrl(
                `Hola, quiero consultar por una propiedad en ${siteConfig.city}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="home-cta__label">Escribinos por WhatsApp</span>
              <span className="home-cta__arrow" aria-hidden="true">
                <ArrowUpRight size={19} />
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default HomeEditorial
