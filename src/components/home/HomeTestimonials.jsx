import Reveal from '../Reveal'
import { testimonials } from '../../data/siteContent'
import './HomeTestimonials.css'

function HomeTestimonials() {
  if (!testimonials.length) return null

  return (
    <section
      className="home-section testimonials"
      data-header-tone="light"
      aria-labelledby="testimonials-title"
    >
      <div className="container">
        <Reveal className="testimonials__head">
          <h2 className="home-heading" id="testimonials-title">
            Lo que cuentan nuestros clientes
          </h2>
          <p className="testimonials__lead">
            Algunas de las personas que ya pasaron por una compra o un alquiler con
            nosotros.
          </p>
        </Reveal>

        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <Reveal
              as="figure"
              className="testimonial"
              key={testimonial.name}
              delay={(index % 2) * 90}
            >
              <blockquote>“{testimonial.quote}”</blockquote>
              <figcaption>
                <span className="testimonial__name">{testimonial.name}</span>
                <span className="testimonial__detail">{testimonial.detail}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HomeTestimonials
