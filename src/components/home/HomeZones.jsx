import { useMemo, useState } from 'react'
import PropertyImage from '../PropertyImage'
import Reveal from '../Reveal'
import { ArrowUpRight } from '../Icons'
import './HomeZones.css'

function HomeZones({ zones = [], properties = [], total = 0, onSelect }) {
  const [active, setActive] = useState(0)

  const zoneImages = useMemo(() => {
    const map = new Map()
    properties.forEach((property) => {
      const zone = String(property.location ?? '').split(',')[0].trim()
      if (zone && !map.has(zone)) {
        map.set(zone, { src: property.image, alt: property.title })
      }
    })
    return map
  }, [properties])

  if (!zones.length) return null

  const activeZone = zones[Math.min(active, zones.length - 1)]
  const activeImage = zoneImages.get(activeZone.name)

  return (
    <section
      id="zonas"
      className="home-section zones"
      data-header-tone="light"
      aria-labelledby="home-zones-title"
    >
      <div className="container">
        <div className="zones__head">
          <Reveal>
            <span className="home-kicker">/Zonas</span>
            <h2 className="home-heading" id="home-zones-title">
              Conocemos cada esquina.
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <p className="home-lead">
              Recorremos la zona antes de recomendar una dirección. Elegí un barrio para
              ver qué hay disponible en el catálogo.
            </p>
          </Reveal>
        </div>

        <div className="zones__layout">
          <Reveal className="zones__list-wrap">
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
                      <small>{zone.count === 1 ? 'prop.' : 'props.'}</small>
                    </span>
                    <span className="zone__arrow" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="zones__foot">
              <span>Tocá una zona para filtrar las propiedades.</span>
              <span className="zones__total">
                <strong>{total}</strong> propiedades activas en el catálogo
              </span>
            </div>
          </Reveal>

          {activeImage ? (
            <Reveal className="zones__preview" delay={120} aria-hidden="true">
              <div className="zones__preview-media" key={activeImage.src}>
                <PropertyImage
                  src={activeImage.src}
                  alt=""
                  loading="lazy"
                  width="900"
                  height="1100"
                />
              </div>
              <div className="zones__preview-cap">
                <span>{activeZone.name}</span>
                <span>{activeZone.note}</span>
              </div>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export default HomeZones
