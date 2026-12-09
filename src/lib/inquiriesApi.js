import { normalizePhone, validateInquiry } from './inquiryValidation'
import { getSupabaseClient, isSupabaseConfigured, supabase } from './supabaseClient'

function logError(context, error) {
  if (import.meta.env.DEV) {
    console.error(context, error)
  }
}

/**
 * Guarda una consulta enviada desde el formulario público.
 * La política RLS permite insertar solo consultas nuevas y,
 * si se indica propiedad, debe ser una propiedad disponible.
 */
export async function createInquiry({
  propertyId = null,
  name,
  email,
  phone,
  message,
}) {
  if (!isSupabaseConfigured) {
    throw new Error(
      'El formulario no está conectado a la base de datos. Configura Supabase para recibir consultas.',
    )
  }

  const validationErrors = validateInquiry({ name, email, phone, message })
  const firstError = Object.values(validationErrors)[0]
  if (firstError) {
    throw new Error(firstError)
  }

  const payload = {
    property_id: propertyId,
    name: String(name ?? '').trim(),
    email: String(email ?? '').trim(),
    phone: normalizePhone(phone),
    message: String(message ?? '').trim(),
    status: 'nueva',
  }

  const { error } = await supabase.from('inquiries').insert(payload)

  if (error) {
    logError('Error al guardar la consulta:', error)
    throw new Error('No pudimos enviar tu consulta. Intentá de nuevo.')
  }
}

/** Lista todas las consultas para el panel (solo admin por RLS). */
export async function getAllInquiries() {
  const { data, error } = await getSupabaseClient()
    .from('inquiries')
    .select(
      `
      id,
      property_id,
      name,
      email,
      phone,
      message,
      status,
      created_at,
      properties ( title, slug )
    `,
    )
    .order('created_at', { ascending: false })

  if (error) {
    logError('Error al cargar las consultas:', error)
    throw new Error('No pudimos cargar las consultas.')
  }

  return (data ?? []).map((row) => ({
    id: row.id,
    propertyId: row.property_id,
    propertyTitle: row.properties?.title ?? null,
    propertySlug: row.properties?.slug ?? null,
    name: row.name,
    email: row.email,
    phone: row.phone ?? '',
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
  }))
}

export async function updateInquiryStatus(id, status) {
  const { error } = await getSupabaseClient()
    .from('inquiries')
    .update({ status })
    .eq('id', id)

  if (error) {
    logError('Error al actualizar la consulta:', error)
    throw new Error('No pudimos actualizar el estado de la consulta.')
  }
}
