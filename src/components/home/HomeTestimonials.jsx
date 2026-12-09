import { useRef, useState } from 'react'
import Reveal from '../Reveal'
import SpotlightCard from '../reactbits/SpotlightCard'
import { ChevronLeft, ChevronRight, Star } from '../Icons'
import { testimonials } from '../../data/siteContent'
import './HomeTestimonials.css'

function HomeTestimonials() {
  const trackRef = useRef(null)
  const [current, setCurrent] = useState(0)

  function scrollToCard(direction) {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('.quote')
    const gap = 20
    const step = card ? card.offsetWidth + gap : track.clientWidth
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  function handleScroll() {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('.quote')
    const gap = 20
    const step = card ? card.offsetWidth + gap : track.clientWidth
    const index = Math.round(track.scrollLeft / step)
    setCurrent(Math.min(testimonials.length - 1, Math.max(0, index)))
  }

  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <Reveal className="section__head">
          <div>
            <span className="eyebrow">05 — Testimonios</span>
            <h2 className="section__title" id="testimonials-title">
              Lo que dicen quienes ya se <em>mudaron</em>.
            </h2>
          </div>

          <div className="testimonials__nav">
            <button
              type="button"
              className="testimonials__btn"
              aria-label="Testimonio anterior"
              onClick={() => scrollToCard(-1)}
            >
              <ChevronLeft size={18} />
            </button>
            <span className="testimonials__counter" aria-live="polite">
              {String(current + 1).padStart(2, '0')} /{' '}
              {String(testimonials.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="testimonials__btn"
              aria-label="Testimonio siguiente"
              onClick={() => scrollToCard(1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div
            className="testimonials__track"
            ref={trackRef}
            onScroll={handleScroll}
            tabIndex={0}
            aria-label="Testimonios de clientes, desplazable"
          >
            {testimonials.map((testimonial) => (
              <SpotlightCard
                key={testimonial.name}
                className="quote"
                theme="dark"
                spotlightColor="rgba(201, 168, 106, 0.8)"
                intensity={0.11}
                spotlightSize={260}
                borderGlow={0.45}
                grain={0.08}
                style={{
                  background: 'var(--surface)',
                  '--spotlight-card-border': 'var(--line)',
                  '--spotlight-card-shadow': 'none',
                }}
              >
                <div className="quote__stars" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} />
                  ))}
                </div>

                <blockquote>“{testimonial.quote}”</blockquote>

                <footer className="quote__foot">
                  <span className="quote__avatar" aria-hidden="true">
                    {testimonial.name.charAt(0)}
                  </span>
                  <span>
                    <span className="quote__name">{testimonial.name}</span>
                    <span className="quote__detail">{testimonial.detail}</span>
                  </span>
                </footer>
              </SpotlightCard>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default HomeTestimonials
