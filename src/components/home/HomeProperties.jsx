import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PropertyCard from '../PropertyCard'
import Reveal from '../Reveal'
import StarBorder from '../reactbits/StarBorder'
import './HomeProperties.css'

const operations = [
  { value: 'todas', label: 'Todas' },
  { value: 'venta', label: 'Venta' },
  { value: 'alquiler', label: 'Alquiler' },
]

const MAX_CARDS = 6

function HomeProperties({ properties = [] }) {
  const [operation, setOperation] = useState('todas')

  const filtered = useMemo(() => {
    if (operation === 'todas') return properties
    return properties.filter((property) => property.operation === operation)
  }, [properties, operation])

  const visible = filtered.slice(0, MAX_CARDS)
  const catalogUrl =
    operation === 'todas' ? '/propiedades' : `/propiedades?operacion=${operation}`

  return (
    <section id="propiedades" className="section properties">
      <div className="container">
        <Reveal className="section__head">
          <div>
            <span className="eyebrow">01 — Propiedades</span>
            <h2 className="section__title">
              Seleccionadas, <em>no</em> acumuladas.
            </h2>
          </div>
          <p className="section__lead">
            Cada propiedad pasa por una visita previa antes de publicarse.
            Preferimos mostrar pocas buenas opciones que decenas de avisos
            repetidos.
          </p>
        </Reveal>

        <Reveal className="properties__bar" delay={80}>
          <div className="chips" role="group" aria-label="Filtrar por operación">
            {operations.map((item) => (
              <button
                key={item.value}
                type="button"
                className={`chip${operation === item.value ? ' is-active' : ''}`}
                aria-pressed={operation === item.value}
                onClick={() => setOperation(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="properties__count" aria-live="polite">
            {visible.length} de {filtered.length} propiedades
          </p>
        </Reveal>

        {visible.length ? (
          <div className="properties__grid">
            {visible.map((property, index) => (
              <Reveal key={property.id} delay={(index % 3) * 90}>
                <PropertyCard property={property} index={index} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="properties__empty">
            <p>No hay propiedades con ese filtro por ahora.</p>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => setOperation('todas')}
            >
              Ver todas las propiedades
            </button>
          </div>
        )}

        <Reveal className="properties__foot" delay={120}>
          <StarBorder
            as={Link}
            to={catalogUrl}
            className="properties__star"
            color="#c6ddcb"
            trailColor="#a9c7b4"
            backgroundColor="rgba(18, 24, 20, 0.75)"
            textColor="#f1eee7"
            borderColor="rgba(241, 238, 231, 0.22)"
            radius={999}
            thickness={1}
            duration={7}
            trailLength={0.22}
            glow={0.45}
            hover="lap"
          >
            Ver las {properties.length} propiedades
          </StarBorder>
        </Reveal>
      </div>
    </section>
  )
}

export default HomeProperties
