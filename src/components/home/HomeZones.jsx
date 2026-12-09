import { useEffect, useState } from 'react'
import DotGrid from '../reactbits/DotGrid'
import Reveal from '../Reveal'
import { ArrowUpRight } from '../Icons'
import './HomeZones.css'

function HomeZones({ zones = [], total = 0, onSelect }) {
  const [active, setActive] = useState(0)
  const [showCanvas, setShowCanvas] = useState(false)

  useEffect(() => {
    const query = window.matchMedia(
      '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
    )
    const sync = () => setShowCanvas(query.matches)
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  if (!zones.length) return null

  return (
    <section id="zonas" className="section zones">
      <div className="zones__bg" aria-hidden="true">
        {showCanvas ? (
          <DotGrid
            dotSize={2.4}
            gap={26}
            baseColor="#24352c"
            activeColor="#a9c7b4"
            proximity={170}
            strength={0.7}
            swell={0.5}
            stretch={0.4}
            glow={0.45}
            opacity={0.75}
            fade={0.3}
            intro={false}
            clickShock={false}
          />
         ) : null}
      </div>

      <div className="container zones__inner">
        <Reveal className="section__head">
          <div>
            <span className="eyebrow">02 — Zonas</span>
            <h2 className="section__title">
              Conocemos cada <em>esquina</em>.
            </h2>
          </div>
          <p className="section__lead">
            Recorremos la zona antes de recomendar una dirección. Elegí un barrio
            para ver qué hay disponible en el catálogo.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <ul className="zones__list">
            {zones.map((zone, index) => (
              <li key={zone.name}>
                <button
                  type="button"
                  className={`zone${active === index ? ' is-active' : ''}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  onClick={() => onSelect?.(zone.name)}
                  aria-label={`Ver propiedades en ${zone.name}`}
                >
                  <span className="zone__index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="zone__name">{zone.name}</span>
                  <span className="zone__note">{zone.note}</span>
                  <span className="zone__count">
                    {zone.count}
                    <small>props.</small>
                  </span>
                  <span className="zone__arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="zones__foot" delay={140}>
          <span className="zones__hint">Tocá una zona para filtrar las propiedades.</span>
          <span className="zones__total">
            <strong>{total}</strong> propiedades activas en el catálogo
          </span>
        </Reveal>
      </div>
    </section>
  )
}

export default HomeZones
