/**
 * Datos generales del sitio.
 * Cambia estos valores por los reales antes de publicar.
 */
export const siteConfig = {
  name: 'Proyecto Inmobiliaria',
  description:
    'Compra, alquiler y acompañamiento para encontrar tu próximo hogar en Uruguay.',
  email: 'contacto@ejemplo.com', // TODO: correo real de la inmobiliaria
  city: 'Montevideo', // TODO: ciudad real
  // Moneda y formato de todos los precios del sitio.
  currency: 'UYU',
  currencyName: 'pesos uruguayos',
  locale: 'es-UY',
  // Número de WhatsApp con prefijo de país y solo dígitos.
  // Ejemplo para Uruguay: 59891234567. Si está vacío, WhatsApp abre con el
  // mensaje escrito y permite elegir el destinatario.
  whatsappNumber: '',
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
