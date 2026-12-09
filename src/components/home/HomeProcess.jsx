import Reveal from '../Reveal'
import { Check } from '../Icons'
import { guarantees, steps } from '../../data/siteContent'
import './HomeProcess.css'

function HomeProcess() {
  return (
    <section id="nosotros" className="section process">
      <div className="container">
        <Reveal className="section__head">
          <div>
            <span className="eyebrow">03 — Cómo trabajamos</span>
            <h2 className="section__title">
              Un proceso <em>simple</em>, sin sorpresas.
            </h2>
          </div>
          <p className="section__lead">
            La misma persona que te recibe es la que te muestra la propiedad y la
            que responde el teléfono después de la firma. Sin call centers en el
            medio.
          </p>
        </Reveal>

        <ol className="process__steps">
          {steps.map((step, index) => (
            <Reveal as="li" className="step" key={step.title} delay={index * 80}>
              <span className="step__num">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="process__band" delay={120}>
          <div className="process__band-copy">
            <span className="eyebrow">Nuestra forma</span>
            <p>
              Menos propiedades, más tiempo para cada una. Así trabajamos desde el
              primer día.
            </p>
          </div>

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
