import { useId, useState } from 'react'
import Reveal from '../Reveal'
import { Minus, Plus } from '../Icons'
import { faqs } from '../../data/siteContent'
import './HomeFaq.css'

function HomeFaq() {
  const [openIndex, setOpenIndex] = useState(0)
  const baseId = useId().replace(/:/g, '')

  return (
    <section
      id="preguntas"
      className="home-section faq"
      data-header-tone="light"
      aria-labelledby="faq-title"
    >
      <div className="container faq__inner">
        <Reveal className="faq__head">
          <span className="home-kicker">/Preguntas frecuentes</span>
          <h2 className="home-heading" id="faq-title">
            Algunas cosas que vale la pena saber
          </h2>
        </Reveal>

        <Reveal className="faq__list" delay={90}>
          {faqs.map((item, index) => {
            const isOpen = openIndex === index
            const buttonId = `${baseId}-faq-btn-${index}`
            const panelId = `${baseId}-faq-panel-${index}`

            return (
              <div className={`faq__item${isOpen ? ' is-open' : ''}`} key={item.question}>
                <h3 className="faq__question">
                  <button
                    type="button"
                    id={buttonId}
                    className="faq__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq__icon" aria-hidden="true">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                </h3>

                {isOpen ? (
                  <div
                    className="faq__panel"
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                  >
                    <p>{item.answer}</p>
                  </div>
                ) : null}
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}

export default HomeFaq
