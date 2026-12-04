import { useMemo, useState } from 'react'
import PropertyCard from '../components/PropertyCard'
import PropertyFilters from '../components/PropertyFilters'
import { availableProperties } from '../data/properties'
import {
  operationLabels,
  propertyTypeLabels,
} from '../lib/propertyLabels'
import { normalizeText } from '../lib/text'
import './PropertiesPage.css'

/**
 * Valores iniciales de los filtros.
 * Se usan al entrar por primera vez y al pulsar "Limpiar filtros".
 */
const initialFilters = {
  query: '',
  operation: 'todas',
  propertyType: 'todos',
  bedrooms: '',
  minPrice: '',
  maxPrice: '',
  sort: 'recientes',
}

function PropertiesPage() {
  const [filters, setFilters] = useState(initialFilters)

  // Un único manejador para todos los campos del formulario.
  function handleFilterChange(event) {
    const { name, value } = event.target
    setFilters((current) => ({ ...current, [name]: value }))
  }

  function resetFilters() {
    setFilters(initialFilters)
  }

  const hasFilters =
    filters.query.trim() !== '' ||
    filters.operation !== 'todas' ||
    filters.propertyType !== 'todos' ||
    filters.bedrooms !== '' ||
    filters.minPrice !== '' ||
    filters.maxPrice !== ''

  /**
   * useMemo evita recalcular la lista en cada render.
   * Solo se recalcula cuando cambian los filtros.
   */
  const results = useMemo(() => {
    const query = normalizeText(filters.query)
    const minPrice =
      filters.minPrice === '' ? null : Number(filters.minPrice)
    const maxPrice =
      filters.maxPrice === '' ? null : Number(filters.maxPrice)
    const minBedrooms =
      filters.bedrooms === '' ? null : Number(filters.bedrooms)

    const filtered = availableProperties.filter((property) => {
      if (query) {
        const searchable = normalizeText(
          [
            property.title,
            property.location,
            property.city,
            propertyTypeLabels[property.propertyType],
            operationLabels[property.operation],
          ].join(' '),
        )

        if (!searchable.includes(query)) return false
      }

      if (
        filters.operation !== 'todas' &&
        property.operation !== filters.operation
      ) {
        return false
      }

      if (
        filters.propertyType !== 'todos' &&
        property.propertyType !== filters.propertyType
      ) {
        return false
      }

      if (minBedrooms !== null && property.bedrooms < minBedrooms) {
        return false
      }

      if (minPrice !== null && property.price < minPrice) return false
      if (maxPrice !== null && property.price > maxPrice) return false

      return true
    })

    // Copiamos antes de ordenar para no modificar los datos originales.
    const sorted = [...filtered]

    switch (filters.sort) {
      case 'precio-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'precio-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'superficie':
        sorted.sort((a, b) => b.area - a.area)
        break
      default:
        sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    }

    return sorted
  }, [filters])

  return (
    <section className="catalog">
      <div className="container">
        <header className="catalog__header">
          <p className="eyebrow">Catálogo</p>
          <h1>Encuentra tu próxima propiedad</h1>
          <p className="catalog__lead">
            Explora las propiedades disponibles y filtra por operación, tipo,
            dormitorios o precio para acotar la búsqueda. Todos los precios
            están expresados en pesos uruguayos (UYU).
          </p>
        </header>

        <PropertyFilters
          filters={filters}
          onChange={handleFilterChange}
          onReset={resetFilters}
          hasFilters={hasFilters}
          resultCount={results.length}
          totalCount={availableProperties.length}
        />

        {results.length > 0 ? (
          <div className="property-grid catalog__grid">
            {results.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="catalog__empty">
            <h2>No encontramos propiedades con esos filtros</h2>
            <p>
              Prueba a ampliar el rango de precio, cambiar la operación o
              eliminar algún filtro.
            </p>
            <button
              className="btn btn--primary"
              type="button"
              onClick={resetFilters}
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default PropertiesPage
