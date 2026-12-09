import { normalizeText } from './text.js'

/**
 * Convierte un título en una dirección válida para la URL.
 * "Ático con terraza" → "atico-con-terraza"
 */
export function generateSlug(value) {
  return normalizeText(value)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 160)
    .replace(/-+$/g, '')
}
