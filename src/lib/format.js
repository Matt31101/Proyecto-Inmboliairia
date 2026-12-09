import { siteConfig } from './siteConfig.js'

/**
 * Formatea un precio en la moneda configurada (UYU por defecto).
 * Muestra el código de la moneda para que nunca haya dudas:
 * "UYU 19.500.000". En alquiler añade "/mes" al final.
 */
export function formatPrice(price, operation, currency = siteConfig.currency) {
  const formatted = new Intl.NumberFormat(siteConfig.locale, {
    style: 'currency',
    currency,
    currencyDisplay: 'code',
    maximumFractionDigits: 0,
  }).format(price)

  return operation === 'alquiler' ? `${formatted}/mes` : formatted
}
