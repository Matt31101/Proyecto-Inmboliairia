import Reveal from '../Reveal'
import { Check } from '../Icons'
import { publicUrl } from '../../lib/publicUrl'
import { guarantees, steps } from '../../data/siteContent'
import './HomeProcess.css'

function HomeProcess() {
  return (
    <section
      id="nosotros"
      className="home-section process"
      data-header-tone="dark"
      aria-labelledby="home-process-title"
    >
      <div className="container">
        <div className="process__head">
          <Reveal>
            <span className="home-kicker">/Cómo trabajamos</span>
            <h2 className="home-heading" id="home-process-title">
              Un proceso simple, sin sorpresas.
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <p className="home-lead">
              La misma persona que te recibe es la que te muestra la propiedad y la que
              responde el teléfono después de la firma. Sin call centers en el medio.
            </p>
          </Reveal>
        </div>

        <ol className="process__steps">
          {steps.map((step, index) => (
            <Reveal
              as="li"
              className="step"
              key={step.title}
              delay={index === 0 ? 0 : 50}
            >
              <figure className="step__media">
                <img
                  src={publicUrl(step.image)}
                  alt={step.imageAlt}
                  loading="lazy"
                  width="1600"
                  height="900"
                />
              </figure>
              <div className="step__body">
                <span className="step__num">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="process__band" delay={80}>
          <span className="process__band-label">/Nuestra forma</span>
          <p className="process__band-text">
            Menos propiedades, más tiempo para cada una. Así trabajamos desde el primer
            día.
          </p>
          <ul className="process__guarantees">
            {guarantees.map((item) => (
              <li key={item}>
                <span className="process__check" aria-hidden="true">
                  <Check size={13} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export default HomeProcess
