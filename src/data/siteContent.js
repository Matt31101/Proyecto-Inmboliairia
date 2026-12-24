/**
 * Contenido editorial del sitio público.
 * Se mantiene separado de las propiedades para poder editarlo sin tocar
 * la base de datos ni los componentes.
 */
export const steps = [
  {
    title: 'Conversamos',
    text: 'Nos contás qué buscás, en qué zona y cuánto pensás invertir.',
    image: '/images/piso-salon.jpg',
    imageAlt: 'Living luminoso con sillón rojo y ventanal',
  },
  {
    title: 'Seleccionamos',
    text: 'Te acercamos pocas opciones, las que encajan de verdad con lo que nos contaste.',
    image: '/images/villa-piscina.jpg',
    imageAlt: 'Villa contemporánea con piscina y jardín',
  },
  {
    title: 'Visitamos',
    text: 'Coordinamos las visitas y resolvemos las dudas en el momento.',
    image: '/images/apartamento.jpg',
    imageAlt: 'Interior de un apartamento luminoso',
  },
  {
    title: 'Cerramos',
    text: 'Revisamos la documentación, negociamos con el propietario y te acompañamos hasta la firma.',
    image: '/images/casa-jardin.jpg',
    imageAlt: 'Casa moderna con jardín iluminada al atardecer',
  },
]

export const faqs = [
  {
    question: '¿Cómo puedo buscar propiedades?',
    answer:
      'Podés usar el buscador de la portada o entrar al catálogo y filtrar por zona, operación, tipo de propiedad, dormitorios y precio.',
  },
  {
    question: '¿Puedo guardar propiedades y búsquedas?',
    answer:
      'Sí. Marcá las propiedades que te interesen y guardá tus búsquedas desde el catálogo. Todo queda solo en este navegador, sin crear una cuenta.',
  },
  {
    question: '¿Cómo coordino una visita?',
    answer:
      'Escribinos desde la ficha de la propiedad o desde Contacto. Coordinamos día y horario según tu disponibilidad.',
  },
  {
    question: '¿Cómo ofrezco mi propiedad?',
    answer:
      'Entrá en «Ofrecer propiedad» y completá el formulario con los datos del inmueble. Te escribimos para coordinar una visita.',
  },
  {
    question: '¿En qué zonas trabajan?',
    answer:
      'Trabajamos en Montevideo, Maldonado y Canelones. Podés ver las zonas en la portada o filtrar el catálogo.',
  },
  {
    question: '¿En qué moneda se muestran los precios?',
    answer:
      'En pesos uruguayos (UYU). En los alquileres indicamos el valor mensual.',
  },
]

export const testimonials = [
  {
    quote:
      'Nos acompañaron durante toda la búsqueda y nunca nos apuraron para firmar. La casa tenía un detalle en la instalación eléctrica y se ocuparon de resolverlo antes de la compra.',
    name: 'Federico B.',
    detail: 'Compra en Montevideo',
  },
  {
    quote:
      'Buscábamos alquilar con dos perros y nos ahorraron un montón de visitas. Consultaron las condiciones antes de coordinar y encontramos el apartamento en la segunda semana.',
    name: 'Sofía y Andrés',
    detail: 'Alquiler en Malvín',
  },
  {
    quote:
      'Vimos la casa dos veces y nos ayudaron a compararla con otra que teníamos en mente. También negociaron el arreglo del techo con el propietario.',
    name: 'Mariana P.',
    detail: 'Compra en Pocitos',
  },
  {
    quote:
      'Ya es la tercera operación que hacemos con ellos. Contestan los mensajes el mismo día y siempre saben qué hay disponible.',
    name: 'Gustavo R.',
    detail: 'Inversión en Cordón',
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
