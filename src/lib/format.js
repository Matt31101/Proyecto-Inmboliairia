import { siteConfig } from './siteConfig'

/**
 * Formatea un precio según la moneda configurada.
 * En alquiler añade "/mes" al final.
 */
export function formatPrice(price, operation, currency = siteConfig.currency) {
  const formatted = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price)

  return operation === 'alquiler' ? `${formatted}/mes` : formatted
}
