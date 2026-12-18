import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowDown, ArrowRight } from '../Icons'
import { publicUrl } from '../../lib/publicUrl'
import { propertyTypeOptions } from '../../lib/propertyLabels'
import './HomeHero.css'

const operations = [
  { value: 'todas', label: 'Todas' },
  { value: 'venta', label: 'Comprar' },
  { value: 'alquiler', label: 'Alquilar' },
]

function ChevronDown() {
  return (
    <svg
      className="home-search__chevron"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function HomeHero({ zones = [] }) {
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
    <>
      <section
        className="hero"
        data-header-tone="dark"
        aria-label="Presentación y búsqueda de propiedades"
      >
        <div className="hero__media" aria-hidden="true">
          <img
            src={publicUrl('/images/casa-jardin.jpg')}
            alt=""
            width="1600"
            height="1067"
            fetchPriority="high"
          />
        </div>
        <div className="hero__shade" aria-hidden="true" />

        <div className="container hero__inner">
          <ul className="hero__labels" aria-label="La inmobiliaria en breve">
            <li>/Venta y alquiler</li>
            <li>/Propiedades seleccionadas</li>
            <li>/Uruguay</li>
          </ul>

          <div className="hero__stage">
            <h1 className="hero__display">
              <span className="hero__line hero__line--first">Encontrá</span>
              <span className="hero__line hero__line--second">
                Tu hogar<sup className="hero__reg">®</sup>
              </span>
            </h1>

            <div className="hero__foot">
              <p className="hero__sub">
                Venta y alquiler de propiedades seleccionadas. Asesoramiento directo,
                visitas coordinadas y acompañamiento hasta la firma.
              </p>
              <a className="hero__scroll" href="#buscador">
                Buscar propiedades
                <ArrowDown size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="hero-search" id="buscador" data-header-tone="light">
        <div className="container">
          <form
            className="home-search"
            role="search"
            aria-label="Buscar propiedades"
            onSubmit={handleSearch}
          >
            <div className="home-search__field">
              <label htmlFor="search-operation">Operación</label>
              <div className="home-search__control">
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
                <ChevronDown />
              </div>
            </div>

            <div className="home-search__field">
              <label htmlFor="search-area">Zona</label>
              <div className="home-search__control">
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
                <ChevronDown />
              </div>
            </div>

            <div className="home-search__field">
              <label htmlFor="search-type">Tipo</label>
              <div className="home-search__control">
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
                <ChevronDown />
              </div>
            </div>

            <button className="home-search__submit" type="submit">
              Buscar
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
    </>
  )
}

export default HomeHero
