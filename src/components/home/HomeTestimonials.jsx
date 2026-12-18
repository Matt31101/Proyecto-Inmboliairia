import { useState } from 'react'
import Reveal from '../Reveal'
import { testimonials } from '../../data/siteContent'
import './HomeTestimonials.css'

function HomeTestimonials() {
  const [current, setCurrent] = useState(0)
  const total = testimonials.length

  if (!total) return null

  const active = testimonials[current % total]

  function move(offset) {
    setCurrent((index) => (index + offset + total) % total)
  }

  return (
    <section
      className="home-section testimonials"
      data-header-tone="light"
      aria-labelledby="testimonials-title"
    >
      <div className="container testimonials__inner">
        <Reveal className="testimonials__head">
          <span className="home-kicker">/Testimonios</span>
          <h2 className="home-heading" id="testimonials-title">
            Lo que dicen quienes ya se mudaron.
          </h2>
          <p className="testimonials__lead">
            La confianza se construye acompañando cada paso. Esto cuentan quienes ya
            encontraron su lugar con nosotros.
          </p>
        </Reveal>

        <Reveal className="testimonials__stage" delay={90}>
          <div className="testimonials__avatar" aria-hidden="true" key={`avatar-${current}`}>
            {active.name.charAt(0)}
          </div>

          <div
            className="testimonials__slide"
            key={`slide-${current}`}
            aria-live="polite"
            aria-atomic="true"
          >
            <blockquote>“{active.quote}”</blockquote>
            <div className="testimonials__meta">
              <p className="testimonials__name">{active.name}</p>
              <p className="testimonials__detail">{active.detail}</p>
            </div>
          </div>

          <div className="testimonials__dots" aria-hidden="true">
            {testimonials.map((testimonial, index) => (
              <span
                key={testimonial.name}
                className={`testimonials__dot${index === current ? ' is-active' : ''}`}
              />
            ))}
          </div>

          <div className="testimonials__controls">
            <button
              type="button"
              className="testimonials__btn"
              onClick={() => move(-1)}
              aria-label="Testimonio anterior"
            >
              Anterior
            </button>
            <button
              type="button"
              className="testimonials__btn"
              onClick={() => move(1)}
              aria-label="Testimonio siguiente"
            >
              Siguiente
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default HomeTestimonials
