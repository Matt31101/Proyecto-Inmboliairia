/**
 * Prepara un texto para búsquedas: minúsculas y sin tildes.
 * Así "atico" encuentra "Ático" y "gracia" encuentra "Gràcia".
 */
export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}
