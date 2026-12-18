/**
 * Contenido editorial del sitio público.
 * Se mantiene separado de las propiedades para poder editarlo sin tocar
 * la base de datos ni los componentes.
 */
export const steps = [
  {
    title: 'Conversamos',
    text: 'Escuchamos qué necesitas, cuánto puedes invertir y para cuándo te mudas.',
    image: '/images/piso-salon.jpg',
    imageAlt: 'Living luminoso con sillón rojo y ventanal',
  },
  {
    title: 'Seleccionamos',
    text: 'Armamos una lista corta con propiedades que cumplen de verdad, no un catálogo infinito.',
    image: '/images/villa-piscina.jpg',
    imageAlt: 'Villa contemporánea con piscina y jardín',
  },
  {
    title: 'Visitamos',
    text: 'Coordinamos las visitas y respondemos cada duda en el momento, sin vueltas.',
    image: '/images/apartamento.jpg',
    imageAlt: 'Interior de un apartamento luminoso',
  },
  {
    title: 'Cerramos',
    text: 'Revisamos la documentación, negociamos y te acompañamos hasta la firma.',
    image: '/images/casa-jardin.jpg',
    imageAlt: 'Casa moderna con jardín iluminada al atardecer',
  },
]

export const faqs = [
  {
    question: '¿Cómo puedo buscar propiedades?',
    answer:
      'Desde el buscador de la portada o del catálogo podés filtrar por operación, zona y tipo de propiedad. En el catálogo también podés ajustar dormitorios, precio y orden de los resultados.',
  },
  {
    question: '¿Puedo guardar propiedades y búsquedas?',
    answer:
      'Sí. Podés marcar propiedades favoritas y guardar tus búsquedas en el navegador sin crear una cuenta. Esa información queda solo en tu dispositivo.',
  },
  {
    question: '¿Cómo coordino una visita?',
    answer:
      'Dejanos tu consulta desde la ficha de una propiedad o desde el formulario de contacto. Te respondemos en menos de 24 horas para coordinar día y horario.',
  },
  {
    question: '¿Cómo ofrezco mi propiedad?',
    answer:
      'Entrá en «Ofrecer propiedad» y completá el formulario con los datos del inmueble. Recibimos tu propuesta como una consulta y te contactamos para coordinar los próximos pasos.',
  },
  {
    question: '¿En qué zonas trabajan?',
    answer:
      'Trabajamos en Montevideo, Maldonado y Canelones, con propiedades en barrios y localidades seleccionadas. Podés explorar las zonas en la portada o filtrar el catálogo.',
  },
  {
    question: '¿En qué moneda se muestran los precios?',
    answer:
      'Todos los precios se publican en pesos uruguayos (UYU). En los alquileres indicamos además el valor mensual.',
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
