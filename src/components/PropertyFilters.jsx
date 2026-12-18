import { useState } from 'react'
import BorderGlow from './reactbits/BorderGlow'
import {
  operationOptions,
  propertyTypeOptions,
} from '../lib/propertyLabels'
import { siteConfig } from '../lib/siteConfig'
import './PropertyFilters.css'

/**
 * Barra de búsqueda y filtros del catálogo.
 * No guarda estado propio: recibe los valores y avisa de los cambios
 * para que la página decida qué propiedades mostrar.
 */
function PropertyFilters({
  filters,
  onChange,
  onReset,
  hasFilters,
  resultCount,
  totalCount,
  isLoading = false,
}) {
  const [isOpen, setIsOpen] = useState(false)

  const resultsLabel =
    resultCount === 1 ? 'propiedad encontrada' : 'propiedades encontradas'

  const activeFilterCount = [
    filters.operation !== 'todas',
    filters.propertyType !== 'todos',
    filters.bedrooms !== '',
    filters.minPrice !== '',
    filters.maxPrice !== '',
  ].filter(Boolean).length

  return (
    <BorderGlow
      className="filters-glow"
      edgeSensitivity={35}
      glowColor="22 60 55"
      backgroundColor="#f7f3ee"
      borderRadius={14}
      glowRadius={22}
      glowIntensity={0.85}
      coneSpread={28}
      fillOpacity={0.28}
      colors={['#d9a37c', '#b5653a', '#e7c6a8']}
    >
    <form
      className="filters"
      role="search"
      aria-label="Buscar y filtrar propiedades"
      aria-busy={isLoading}
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="filters__search">
        <label className="visually-hidden" htmlFor="filtro-buscar">
          Buscar propiedades por título, zona o ciudad
        </label>
        <svg
          className="filters__search-icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.6-3.6" />
        </svg>
        <input
          id="filtro-buscar"
          name="query"
          type="search"
          placeholder="Buscá por título, zona o ciudad..."
          autoComplete="off"
          value={filters.query}
          onChange={onChange}
        />
      </div>

      <button
        className={`filters__toggle${isOpen ? ' is-open' : ''}`}
        type="button"
        aria-expanded={isOpen}
        aria-controls="filtros-avanzados"
        onClick={() => setIsOpen((open) => !open)}
      >
        Filtros
        {activeFilterCount > 0 && (
          <span className="filters__toggle-count">{activeFilterCount}</span>
        )}
        <svg
          className="filters__toggle-icon"
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div
        id="filtros-avanzados"
        className={`filters__grid${isOpen ? ' is-open' : ''}`}
      >
        <div className="field">
          <label htmlFor="filtro-operacion">Operación</label>
          <select
            id="filtro-operacion"
            name="operation"
            value={filters.operation}
            onChange={onChange}
          >
            <option value="todas">Todas</option>
            {operationOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="filtro-tipo">Tipo de propiedad</label>
          <select
            id="filtro-tipo"
            name="propertyType"
            value={filters.propertyType}
            onChange={onChange}
          >
            <option value="todos">Todos</option>
            {propertyTypeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="filtro-dormitorios">Dormitorios</label>
          <select
            id="filtro-dormitorios"
            name="bedrooms"
            value={filters.bedrooms}
            onChange={onChange}
          >
            <option value="">Cualquiera</option>
            <option value="1">1 o más</option>
            <option value="2">2 o más</option>
            <option value="3">3 o más</option>
            <option value="4">4 o más</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="filtro-precio-min">
            Precio mínimo ({siteConfig.currency})
          </label>
          <input
            id="filtro-precio-min"
            name="minPrice"
            type="number"
            inputMode="numeric"
            min="0"
            step="1000"
            placeholder="Sin mínimo"
            value={filters.minPrice}
            onChange={onChange}
          />
        </div>

        <div className="field">
          <label htmlFor="filtro-precio-max">
            Precio máximo ({siteConfig.currency})
          </label>
          <input
            id="filtro-precio-max"
            name="maxPrice"
            type="number"
            inputMode="numeric"
            min="0"
            step="1000"
            placeholder="Sin máximo"
            value={filters.maxPrice}
            onChange={onChange}
          />
        </div>

        <div className="field">
          <label htmlFor="filtro-orden">Ordenar por</label>
          <select
            id="filtro-orden"
            name="sort"
            value={filters.sort}
            onChange={onChange}
          >
            <option value="recientes">Más recientes</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
            <option value="superficie">Superficie: mayor a menor</option>
          </select>
        </div>
      </div>

      <div className="filters__footer">
        <p className="filters__count" role="status" aria-live="polite">
          {isLoading ? (
            'Cargando propiedades...'
          ) : (
            <>
              <strong>{resultCount}</strong> {resultsLabel}
              <span className="filters__total">
                {' '}
                de {totalCount} disponibles
              </span>
            </>
          )}
        </p>

        <button
          className="btn btn--ghost filters__reset"
          type="button"
          onClick={onReset}
          disabled={!hasFilters}
        >
          Limpiar filtros
        </button>
      </div>
    </form>
    </BorderGlow>
  )
}

export default PropertyFilters
