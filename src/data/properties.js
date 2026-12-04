/**
 * Datos de ejemplo para construir la interfaz antes de conectar Supabase.
 * En la Etapa 7 estos datos se sustituirán por consultas a la base de datos.
 */
export const properties = [
  {
    id: 1,
    slug: 'villa-con-piscina-los-olivos',
    title: 'Villa con piscina y jardín',
    operation: 'venta',
    propertyType: 'casa',
    price: 465000,
    currency: 'EUR',
    location: 'Los Olivos, Madrid',
    city: 'Madrid',
    bedrooms: 4,
    bathrooms: 3,
    area: 280,
    image: '/images/villa-piscina.jpg',
    status: 'disponible',
    featured: true,
  },
  {
    id: 2,
    slug: 'apartamento-luminoso-centro',
    title: 'Apartamento luminoso en el centro',
    operation: 'alquiler',
    propertyType: 'apartamento',
    price: 1450,
    currency: 'EUR',
    location: 'Centro, Madrid',
    city: 'Madrid',
    bedrooms: 2,
    bathrooms: 2,
    area: 95,
    image: '/images/apartamento.jpg',
    status: 'disponible',
    featured: true,
  },
  {
    id: 3,
    slug: 'casa-moderna-con-jardin',
    title: 'Casa moderna con jardín',
    operation: 'venta',
    propertyType: 'casa',
    price: 425000,
    currency: 'EUR',
    location: 'Las Rozas, Madrid',
    city: 'Madrid',
    bedrooms: 4,
    bathrooms: 3,
    area: 220,
    image: '/images/casa-jardin.jpg',
    status: 'disponible',
    featured: true,
  },
]

export const featuredProperties = properties.filter(
  (property) => property.featured,
)
