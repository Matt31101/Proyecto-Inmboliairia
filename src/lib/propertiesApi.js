import { availableProperties, featuredProperties } from '../data/properties'
import { supabase } from './supabaseClient'

/**
 * Columnas que necesita la interfaz. Se piden de forma explícita para
 * no depender de columnas internas que se añadan en el futuro.
 */
export const PROPERTY_COLUMNS = `
  id,
  slug,
  title,
  description,
  operation,
  property_type,
  price,
  currency,
  location,
  city,
  bedrooms,
  bathrooms,
  area,
  images,
  amenities,
  status,
  featured,
  created_at
`

/**
 * Convierte una fila de PostgreSQL (snake_case) al formato que usan
 * los componentes de React (camelCase).
 */
export function mapProperty(row) {
  const images =
    Array.isArray(row.images) && row.images.length > 0
      ? row.images
      : ['/images/hero.jpg']

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description ?? '',
    operation: row.operation,
    propertyType: row.property_type,
    price: Number(row.price),
    currency: row.currency,
    location: row.location,
    city: row.city,
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    area: Number(row.area),
    image: images[0],
    images,
    amenities: Array.isArray(row.amenities) ? row.amenities : [],
    status: row.status,
    featured: row.featured,
    createdAt: row.created_at,
  }
}

/**
 * Los errores técnicos se registran en desarrollo, pero la interfaz
 * recibe un mensaje claro y sin detalles internos de la base.
 */
function createLoadError(error) {
  if (import.meta.env.DEV) {
    console.error('Error al consultar propiedades:', error)
  }

  return new Error(
    'No pudimos cargar las propiedades. Revisa la conexión e inténtalo de nuevo.',
  )
}

/**
 * Propiedades que puede ver el público. RLS ya excluye las vendidas,
 * alquiladas o reservadas, y la consulta lo refuerza.
 */
export async function getAvailableProperties() {
  if (!supabase) return availableProperties

  const { data, error } = await supabase
    .from('properties')
    .select(PROPERTY_COLUMNS)
    .eq('status', 'disponible')
    .order('created_at', { ascending: false })

  if (error) throw createLoadError(error)

  return (data ?? []).map(mapProperty)
}

/**
 * Propiedades destacadas para la portada.
 */
export async function getFeaturedProperties() {
  if (!supabase) return featuredProperties

  const { data, error } = await supabase
    .from('properties')
    .select(PROPERTY_COLUMNS)
    .eq('status', 'disponible')
    .eq('featured', true)
    .order('created_at', { ascending: false })

  if (error) throw createLoadError(error)

  return (data ?? []).map(mapProperty)
}

/**
 * Devuelve una propiedad disponible por su slug, o null si no existe.
 * Las propiedades vendidas tampoco se encuentran por URL directa.
 */
export async function getPropertyBySlug(slug) {
  if (!supabase) {
    return availableProperties.find((property) => property.slug === slug) ?? null
  }

  const { data, error } = await supabase
    .from('properties')
    .select(PROPERTY_COLUMNS)
    .eq('slug', slug)
    .eq('status', 'disponible')
    .maybeSingle()

  if (error) throw createLoadError(error)

  return data ? mapProperty(data) : null
}
