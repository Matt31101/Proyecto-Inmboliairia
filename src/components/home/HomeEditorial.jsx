import Magnet from '../reactbits/Magnet'
import ShinyText from '../reactbits/ShinyText'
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
      <picture className="home-cta-section__picture">
        <source
          srcSet={`${publicUrl('/images/casa-blanca-480.webp')} 480w, ${publicUrl('/images/casa-blanca-800.webp')} 800w, ${publicUrl('/images/casa-blanca.webp')} 1200w`}
          sizes="100vw"
          type="image/webp"
        />
        <img
          className="home-cta-section__bg"
          src={publicUrl('/images/casa-blanca.jpg')}
          alt=""
          width="1600"
          height="1067"
          loading="lazy"
          decoding="async"
        />
      </picture>
      <div className="home-cta-section__shade" aria-hidden="true" />

      <div className="container home-cta-section__inner">
        <Reveal>
          <h2 id="home-cta-title">Tu próxima etapa empieza con una buena decisión.</h2>
          <p>
            Contanos qué buscás y te acompañamos a encontrarlo, con atención directa de
            principio a fin.
          </p>
          <div className="home-cta-section__actions">
            <Magnet
              padding={70}
              magnetStrength={5}
              maxOffset={8}
              wrapperClassName="home-cta-magnet"
            >
              <a
                className="home-cta home-cta--light"
                href={buildWhatsAppUrl(
                  `Hola, quiero consultar por una propiedad en ${siteConfig.city}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="home-cta__label">
                  <ShinyText
                    text="Escribinos por WhatsApp"
                    color="#40251a"
                    shineColor="#b5653a"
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
        </Reveal>
      </div>
    </section>
  )
}

export default HomeEditorial
