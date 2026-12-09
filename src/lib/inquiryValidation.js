export const INQUIRY_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function normalizePhone(value) {
  const trimmed = String(value ?? '').trim()
  return trimmed === '' ? null : trimmed
}

/**
 * Valida una consulta pública respetando las restricciones de PostgreSQL
 * definidas en supabase/migrations/20261204000000_initial_schema.sql.
 */
export function validateInquiry(values) {
  const errors = {}
  const name = String(values?.name ?? '').trim()
  const email = String(values?.email ?? '').trim()
  const phone = String(values?.phone ?? '').trim()
  const message = String(values?.message ?? '').trim()

  if (name.length < 2) {
    errors.name = 'Escribí tu nombre (al menos 2 caracteres).'
  } else if (name.length > 100) {
    errors.name = 'El nombre no puede superar los 100 caracteres.'
  }

  if (!INQUIRY_EMAIL_RE.test(email) || email.length > 254) {
    errors.email = 'Escribí un correo válido (ejemplo: nombre@correo.com).'
  }

  if (phone) {
    if (phone.replace(/\D/g, '').length < 6) {
      errors.phone = 'El teléfono debe tener al menos 6 dígitos.'
    } else if (phone.length > 40) {
      errors.phone = 'El teléfono no puede superar los 40 caracteres.'
    }
  }

  if (message.length < 10) {
    errors.message = 'Contanos un poco más (al menos 10 caracteres).'
  } else if (message.length > 2000) {
    errors.message = 'El mensaje no puede superar los 2000 caracteres.'
  }

  return errors
}
