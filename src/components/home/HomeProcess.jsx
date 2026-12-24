import Reveal from '../Reveal'
import { publicUrl } from '../../lib/publicUrl'
import { steps } from '../../data/siteContent'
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
            <h2 className="home-heading" id="home-process-title">
              Cómo trabajamos
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <p className="home-lead">
              La misma persona que te recibe es la que te muestra la propiedad y te
              responde después de la firma.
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
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HomeProcess
