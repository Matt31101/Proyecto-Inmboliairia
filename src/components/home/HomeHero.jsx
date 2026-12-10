import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PropertyImage from '../PropertyImage'
import { ArrowRight } from '../Icons'
import Reveal from '../Reveal'
import ShinyText from '../reactbits/ShinyText'
import { publicUrl } from '../../lib/publicUrl'
import { formatPrice } from '../../lib/format'
import {
  propertyStatusLabels,
  propertyTypeLabels,
  propertyTypeOptions,
} from '../../lib/propertyLabels'
import './HomeHero.css'

const operations = [
  { value: 'todas', label: 'Todas' },
  { value: 'venta', label: 'Comprar' },
  { value: 'alquiler', label: 'Alquilar' },
]

function HomeHero({ property, zones = [], stats = [] }) {
  const navigate = useNavigate()
  const [operation, setOperation] = useState('todas')
  const [area, setArea] = useState('todas')
  const [propertyType, setPropertyType] = useState('todos')

  function handleSearch(event) {
    event.preventDefault()

    const params = new URLSearchParams()
    if (operation !== 'todas') params.set('operacion', operation)
    if (area !== 'todas') params.set('zona', area)
    if (propertyType !== 'todos') params.set('tipo', propertyType)

    const query = params.toString()
    navigate(`/propiedades${query ? `?${query}` : ''}`)
  }

  return (
    <section className="hero" aria-label="Presentación y búsqueda de propiedades">
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <Reveal className="hero__copy">
          <span className="eyebrow hero__eyebrow">Inmobiliaria · Uruguay</span>

          <h1 className="hero__title">
            <span>Tu próximo hogar, </span>
            <span>
              en el <em>lugar</em> correcto.
            </span>
          </h1>

          <p className="hero__sub">
            Venta y alquiler de propiedades seleccionadas. Asesoramiento directo,
            visitas coordinadas y acompañamiento hasta la firma.
          </p>

          <form className="search" role="search" aria-label="Buscar propiedades" onSubmit={handleSearch}>
            <div className="search__field">
              <label htmlFor="search-operation">Operación</label>
              <select
                id="search-operation"
                value={operation}
                onChange={(event) => setOperation(event.target.value)}
              >
                {operations.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="search__field">
              <label htmlFor="search-area">Zona</label>
              <select
                id="search-area"
                value={area}
                onChange={(event) => setArea(event.target.value)}
              >
                <option value="todas">Todas las zonas</option>
                {zones.map((zone) => (
                  <option key={zone.name} value={zone.name}>
                    {zone.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="search__field">
              <label htmlFor="search-type">Tipo</label>
              <select
                id="search-type"
                value={propertyType}
                onChange={(event) => setPropertyType(event.target.value)}
              >
                <option value="todos">Cualquier tipo</option>
                {propertyTypeOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <button className="search__submit" type="submit">
              Buscar
              <ArrowRight size={18} />
            </button>
          </form>

          <ul className="hero__metrics">
            {stats.map((metric) => (
              <li className="metric" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="hero__visual" delay={120}>
          {property ? (
            <figure className="featured">
              <div className="featured__media">
                <PropertyImage
                  src={property.image}
                  alt={`Fotografía de ${property.title}`}
                  width="900"
                  height="1125"
                />
                <span className="featured__chip">Destacada</span>
                <span className="featured__status">
                  <span className="featured__dot" aria-hidden="true" />
                  <ShinyText
                    text={propertyStatusLabels[property.status] ?? 'Disponible'}
                    color="rgba(169, 199, 180, 0.9)"
                    shineColor="#ffffff"
                    speed={4.5}
                    shineWidth={28}
                    trigger="view"
                  />
                </span>
              </div>

              <figcaption className="featured__body">
                <div className="featured__head">
                  <div>
                    <p className="featured__price">
                      {formatPrice(property.price, property.operation, property.currency)}
                    </p>
                    <p className="featured__title">{property.title}</p>
                  </div>
                  <span className="featured__link" aria-hidden="true">
                    <ArrowRight size={18} />
                  </span>
                </div>

                <div className="featured__meta">
                  <span>{propertyTypeLabels[property.propertyType] ?? property.propertyType}</span>
                  <span>{property.bedrooms} dorm.</span>
                  <span>{property.bathrooms} baños</span>
                  <span>{property.area} m²</span>
                </div>
              </figcaption>

              <Link
                className="featured__open"
                to={`/propiedades/${property.slug}`}
                aria-label={`Ver ${property.title}`}
              >
                <span className="sr-only">Ver ficha completa</span>
              </Link>
            </figure>
          ) : (
            <figure className="featured featured--empty">
              <div className="featured__media">
                <img src={publicUrl('/images/hero.jpg')} alt="" width="900" height="1125" />
              </div>
            </figure>
          )}

          <p className="hero__note">{property?.location ?? 'Propiedades seleccionadas'}</p>
        </Reveal>
      </div>
    </section>
  )
}

export default HomeHero
