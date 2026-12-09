/**
 * Contenido editorial del sitio público.
 * Se mantiene separado de las propiedades para poder editarlo sin tocar
 * la base de datos ni los componentes.
 */
export const steps = [
  {
    title: 'Conversamos',
    text: 'Escuchamos qué necesitas, cuánto puedes invertir y para cuándo te mudas.',
  },
  {
    title: 'Seleccionamos',
    text: 'Armamos una lista corta con propiedades que cumplen de verdad, no un catálogo infinito.',
  },
  {
    title: 'Visitamos',
    text: 'Coordinamos las visitas y respondemos cada duda en el momento, sin vueltas.',
  },
  {
    title: 'Cerramos',
    text: 'Revisamos la documentación, negociamos y te acompañamos hasta la firma.',
  },
]

export const guarantees = [
  'Respuesta en menos de 24 horas',
  'Visitas coordinadas en un solo día',
  'Documentación revisada antes de la firma',
]

export const testimonials = [
  {
    quote:
      'Nos acompañaron durante toda la búsqueda y nunca nos apuraron para firmar. Encontramos una casa que encaja con lo que necesitábamos.',
    name: 'Federico B.',
    detail: 'Compra · Montevideo',
  },
  {
    quote:
      'Buscábamos alquilar con dos perros y casi todos nos decían que no. Nos guiaron hasta el edificio correcto y resolvieron todo rápido.',
    name: 'Sofía y Andrés',
    detail: 'Alquiler · Malvín',
  },
  {
    quote:
      'Nos mostraron un detalle de la casa antes de ofertar y negociaron el arreglo con el propietario. Se nota que conocen lo que venden.',
    name: 'Mariana P.',
    detail: 'Compra · Pocitos',
  },
  {
    quote:
      'Siempre contestan, siempre saben qué hay disponible. Es la tercera operación que hacemos con ellos y repetiríamos sin dudarlo.',
    name: 'Gustavo R.',
    detail: 'Inversión · Cordón',
  },
]

const zoneNotes = {
  Montevideo: 'Capital y barrios consolidados',
  Maldonado: 'Costa, playas y Punta del Este',
  Canelones: 'Ciudad de la Costa y alrededores',
}

/**
 * Construye zonas a partir de la ubicación real de las propiedades.
 * La primera parte de "location" suele ser el barrio o la localidad:
 * "Pocitos, Montevideo" → "Pocitos".
 */
export function buildZones(properties) {
  const groups = new Map()

  properties.forEach((property) => {
    const zone = String(property.location ?? '').split(',')[0].trim()
    if (!zone) return

    const current = groups.get(zone) ?? {
      name: zone,
      count: 0,
      note: property.city || zoneNotes[zone] || 'Propiedades seleccionadas',
    }
    current.count += 1
    groups.set(zone, current)
  })

  return [...groups.values()]
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'es'))
    .slice(0, 6)
}
