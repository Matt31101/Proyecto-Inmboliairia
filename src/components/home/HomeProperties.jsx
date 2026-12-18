import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from '../Icons'
import Magnet from '../reactbits/Magnet'
import ShinyText from '../reactbits/ShinyText'
import Reveal from '../Reveal'
import HomePropertyCard from './HomePropertyCard'
import './HomeProperties.css'

const operations = [
  { value: 'todas', label: 'Todas' },
  { value: 'venta', label: 'Venta' },
  { value: 'alquiler', label: 'Alquiler' },
]

const MAX_CARDS = 5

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
    <section
      id="propiedades"
      className="home-section properties"
      data-header-tone="light"
      aria-labelledby="home-properties-title"
    >
      <div className="container">
        <div className="properties__head">
          <Reveal className="properties__intro">
            <span className="home-kicker">/Propiedades</span>
            <h2 className="home-heading" id="home-properties-title">
              Propiedades con una historia que contar
            </h2>
          </Reveal>
          <Reveal className="properties__aside" delay={90}>
            <p className="home-lead">
              Cada propiedad pasa por una visita previa antes de publicarse. Preferimos
              mostrar pocas buenas opciones que decenas de avisos repetidos.
            </p>
          </Reveal>
        </div>

        <Reveal className="properties__bar" delay={60}>
          <div className="properties__filters" role="group" aria-label="Filtrar por operación">
            {operations.map((item) => (
              <button
                key={item.value}
                type="button"
                className={`home-chip${operation === item.value ? ' is-active' : ''}`}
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
          <div className="hgrid">
            {visible.map((property, index) => (
              <Reveal key={property.id} className="hgrid__item" delay={(index % 2) * 80}>
                <HomePropertyCard
                  property={property}
                  sizes={
                    visible.length === 1 || index === 2
                      ? '(max-width: 760px) calc(100vw - 40px), 94vw'
                      : undefined
                  }
                />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="properties__empty">
            <p>No hay propiedades con ese filtro por ahora.</p>
            <button
              type="button"
              className="home-cta"
              onClick={() => setOperation('todas')}
            >
              <span className="home-cta__label">Ver todas las propiedades</span>
              <span className="home-cta__arrow" aria-hidden="true">
                <ArrowUpRight size={19} />
              </span>
            </button>
          </div>
        )}

        <Reveal className="properties__foot" delay={100}>
          <Magnet
            padding={70}
            magnetStrength={5}
            maxOffset={8}
            wrapperClassName="home-cta-magnet"
          >
            <Link className="home-cta" to={catalogUrl}>
              <span className="home-cta__label">
                <ShinyText
                  text={`Ver las ${properties.length} propiedades`}
                  color="#f1ece6"
                  shineColor="#f6d7b8"
                  speed={1.3}
                  shineWidth={50}
                  trigger="hover"
                />
              </span>
              <span className="home-cta__arrow" aria-hidden="true">
                <ArrowUpRight size={19} />
              </span>
            </Link>
          </Magnet>
        </Reveal>
      </div>
    </section>
  )
}

export default HomeProperties
