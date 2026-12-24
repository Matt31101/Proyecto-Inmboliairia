import { Link } from 'react-router-dom'
import Magnet from '../reactbits/Magnet'
import ShinyText from '../reactbits/ShinyText'
import PropertyImage from '../PropertyImage'
import Reveal from '../Reveal'
import { ArrowUpRight } from '../Icons'
import './HomeIntro.css'

function HomeIntro({ images = [] }) {
  return (
    <section
      className="home-section intro"
      data-header-tone="light"
      aria-label="Sobre la inmobiliaria"
    >
      <div className="container">
        <Reveal>
          <h2 className="intro__statement">
            Trabajamos con pocas propiedades a la vez. Así podemos visitarlas, conocer
            cada detalle y acompañarte de cerca en la compra o el alquiler.
          </h2>
          <div className="intro__actions">
            <Magnet
              padding={70}
              magnetStrength={5}
              maxOffset={8}
              wrapperClassName="home-cta-magnet"
            >
              <Link className="home-cta" to="/propiedades">
                <span className="home-cta__label">
                  <ShinyText
                    text="Ver propiedades"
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
              </Link>
            </Magnet>
          </div>
        </Reveal>
      </div>

      {images.length ? (
        <Reveal className="intro__gallery" delay={120}>
          <h3 className="sr-only">Propiedades del catálogo</h3>
          <div className="intro__viewport">
            <div className="intro__track">
              {[0, 1].map((copy) => (
                <div
                  className="intro__group"
                  key={copy}
                  aria-hidden={copy === 1 ? 'true' : undefined}
                >
                  {images.map((image, index) => (
                    <div className="intro__shot" key={`${copy}-${image.src}-${index}`}>
                      <PropertyImage
                        src={image.src}
                        alt={copy === 0 ? image.alt : ''}
                        loading="lazy"
                        width="900"
                        height="1100"
                        sizes="(max-width: 864px) 190px, (max-width: 1100px) 22vw, 310px"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      ) : null}
    </section>
  )
}

export default HomeIntro
