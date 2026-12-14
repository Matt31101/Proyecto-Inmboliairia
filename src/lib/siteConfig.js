/**
 * Datos generales del sitio.
 * Cambia estos valores por los reales antes de publicar.
 */
export const siteConfig = {
  name: 'Proyecto Inmobiliaria',
  description:
    'Compra, alquiler y acompañamiento para encontrar tu próximo hogar en Uruguay.',
  email: 'contacto@proyecto-inmobiliaria.uy', // demo: reemplazar por el correo real
  city: 'Montevideo', // TODO: ciudad real
  // Moneda y formato de todos los precios del sitio.
  currency: 'UYU',
  currencyName: 'pesos uruguayos',
  locale: 'es-UY',
  // Número de WhatsApp con prefijo de país y solo dígitos.
  // Demo: mismo número de los otros proyectos del portfolio. Reemplazar por
  // el real antes de publicar.
  whatsappNumber: '59899123456',
}

/**
 * Construye un enlace de WhatsApp con un mensaje ya escrito.
 * No necesita API ni servicios de pago.
 */
export function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(message)
  const number = siteConfig.whatsappNumber.trim()

  return number
    ? `https://wa.me/${number}?text=${text}`
    : `https://wa.me/?text=${text}`
}
