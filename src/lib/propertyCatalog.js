import { operationLabels, propertyTypeLabels } from './propertyLabels.js'
import { normalizeText } from './text.js'

/**
 * Valores iniciales de los filtros del catálogo.
 */
export const initialFilters = {
  query: '',
  operation: 'todas',
  propertyType: 'todos',
  bedrooms: '',
  minPrice: '',
  maxPrice: '',
  sort: 'recientes',
}

const validOperations = ['venta', 'alquiler']
const validTypes = ['casa', 'apartamento', 'atico', 'duplex']
const validSorts = ['recientes', 'precio-asc', 'precio-desc', 'superficie']

function readPriceParam(value) {
  if (value === null || value.trim() === '') return ''
  const price = Number(value)
  return Number.isFinite(price) && price >= 0 ? String(price) : ''
}

/**
 * Convierte parámetros de búsqueda (?operacion=, ?zona=, ?tipo=)
 * al estado de filtros del catálogo.
 */
export function readFiltersFromParams(params) {
  const operation = params.get('operacion') ?? ''
  const propertyType = params.get('tipo') ?? ''
  const zone = params.get('buscar') ?? params.get('zona') ?? ''
  const bedrooms = params.get('dormitorios') ?? ''
  const sort = params.get('orden') ?? ''

  return {
    ...initialFilters,
    query: zone.trim(),
    operation: validOperations.includes(operation) ? operation : 'todas',
    propertyType: validTypes.includes(propertyType) ? propertyType : 'todos',
    bedrooms: ['1', '2', '3', '4'].includes(bedrooms) ? bedrooms : '',
    minPrice: readPriceParam(params.get('precioMin')),
    maxPrice: readPriceParam(params.get('precioMax')),
    sort: validSorts.includes(sort) ? sort : 'recientes',
  }
}

/** Convierte todos los filtros activos a parámetros reaplicables del catálogo. */
export function writeFiltersToParams(filters) {
  const params = new URLSearchParams()
  if (filters.query.trim()) params.set('buscar', filters.query.trim())
  if (validOperations.includes(filters.operation)) {
    params.set('operacion', filters.operation)
  }
  if (validTypes.includes(filters.propertyType)) {
    params.set('tipo', filters.propertyType)
  }
  if (['1', '2', '3', '4'].includes(filters.bedrooms)) {
    params.set('dormitorios', filters.bedrooms)
  }
  const minPrice = readPriceParam(filters.minPrice)
  const maxPrice = readPriceParam(filters.maxPrice)
  if (minPrice) params.set('precioMin', minPrice)
  if (maxPrice) params.set('precioMax', maxPrice)
  if (validSorts.includes(filters.sort) && filters.sort !== 'recientes') {
    params.set('orden', filters.sort)
  }
  return params
}

/**
 * Indica si hay al menos un filtro activo distinto del estado inicial.
 */
export function hasActiveFilters(filters) {
  return (
    filters.query.trim() !== '' ||
    filters.operation !== 'todas' ||
    filters.propertyType !== 'todos' ||
    filters.bedrooms !== '' ||
    filters.minPrice !== '' ||
    filters.maxPrice !== ''
  )
}

/**
 * Filtra y ordena el listado de propiedades según el estado del formulario.
 */
export function filterAndSortProperties(properties, filters) {
  const query = normalizeText(filters.query)
  const minPrice = filters.minPrice === '' ? null : Number(filters.minPrice)
  const maxPrice = filters.maxPrice === '' ? null : Number(filters.maxPrice)
  const minBedrooms = filters.bedrooms === '' ? null : Number(filters.bedrooms)

  const filtered = properties.filter((property) => {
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
      sorted.sort((a, b) =>
        String(b.createdAt ?? '').localeCompare(String(a.createdAt ?? '')),
      )
  }

  return sorted
}
