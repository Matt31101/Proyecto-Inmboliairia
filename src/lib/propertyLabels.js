/**
 * Nombres visibles de operaciones y tipos de propiedad.
 * Se usan en el catálogo, los filtros y las tarjetas.
 */
export const operationLabels = {
  venta: 'En venta',
  alquiler: 'En alquiler',
}

export const operationOptions = [
  { value: 'venta', label: 'Venta' },
  { value: 'alquiler', label: 'Alquiler' },
]

export const propertyTypeLabels = {
  casa: 'Casa',
  apartamento: 'Apartamento',
  atico: 'Ático',
  duplex: 'Dúplex',
}

export const propertyTypeOptions = [
  { value: 'casa', label: 'Casa' },
  { value: 'apartamento', label: 'Apartamento' },
  { value: 'atico', label: 'Ático' },
  { value: 'duplex', label: 'Dúplex' },
]

/**
 * Estados internos de una publicación.
 * Solo las propiedades "disponible" aparecen en el sitio público.
 */
export const propertyStatusLabels = {
  disponible: 'Disponible',
  reservada: 'Reservada',
  vendida: 'Vendida',
  alquilada: 'Alquilada',
}

export const propertyStatusOptions = [
  { value: 'disponible', label: 'Disponible' },
  { value: 'reservada', label: 'Reservada' },
  { value: 'vendida', label: 'Vendida' },
  { value: 'alquilada', label: 'Alquilada' },
]
