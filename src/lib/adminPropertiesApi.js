import {
  PROPERTY_COLUMNS,
  mapProperty,
} from './propertiesApi'
import { getSupabaseClient } from './supabaseClient'

const IMAGE_BUCKET = 'property-images'

function logError(context, error) {
  if (import.meta.env.DEV) {
    console.error(context, error)
  }
}

/**
 * Lista todas las propiedades, incluidas las vendidas o reservadas.
 * La política RLS solo permite esta lectura a un administrador.
 */
export async function getAllProperties() {
  const { data, error } = await getSupabaseClient()
    .from('properties')
    .select(PROPERTY_COLUMNS)
    .order('created_at', { ascending: false })

  if (error) {
    logError('Error al cargar las propiedades del panel:', error)
    throw new Error('No pudimos cargar las propiedades del panel.')
  }

  return (data ?? []).map(mapProperty)
}

export async function getPropertyById(id) {
  const { data, error } = await getSupabaseClient()
    .from('properties')
    .select(PROPERTY_COLUMNS)
    .eq('id', id)
    .maybeSingle()

  if (error) {
    logError('Error al cargar la propiedad:', error)
    throw new Error('No pudimos cargar esta propiedad.')
  }

  return data ? mapProperty(data) : null
}

export async function createProperty(values) {
  const { data, error } = await getSupabaseClient()
    .from('properties')
    .insert(values)
    .select(PROPERTY_COLUMNS)
    .single()

  if (error) {
    logError('Error al crear la propiedad:', error)
    throw error
  }

  return mapProperty(data)
}

export async function updateProperty(id, values) {
  const { data, error } = await getSupabaseClient()
    .from('properties')
    .update(values)
    .eq('id', id)
    .select(PROPERTY_COLUMNS)
    .single()

  if (error) {
    logError('Error al actualizar la propiedad:', error)
    throw error
  }

  return mapProperty(data)
}

export async function deleteProperty(id) {
  const { error } = await getSupabaseClient()
    .from('properties')
    .delete()
    .eq('id', id)

  if (error) {
    logError('Error al eliminar la propiedad:', error)
    throw error
  }
}

/**
 * Sube una fotografía al bucket público y devuelve su URL.
 * El límite y los formatos también se validan en el navegador.
 */
export async function uploadPropertyImage(file) {
  const extensionByType = {
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/webp': 'webp',
  }
  const extension = extensionByType[file.type] ?? 'jpg'
  const path = `${new Date().getFullYear()}/${crypto.randomUUID()}.${extension}`

  const { error } = await getSupabaseClient()
    .storage.from(IMAGE_BUCKET)
    .upload(path, file, {
      cacheControl: '31536000',
      contentType: file.type,
      upsert: false,
    })

  if (error) {
    logError('Error al subir la fotografía:', error)
    throw error
  }

  const { data } = getSupabaseClient()
    .storage.from(IMAGE_BUCKET)
    .getPublicUrl(path)

  return data.publicUrl
}

export function getPropertySaveErrorMessage(error) {
  if (error?.code === '23505') {
    return 'Ya existe una propiedad con esa dirección (slug). Elige otra diferente.'
  }

  if (error?.code === '23514') {
    return 'Algún dato no cumple las reglas de la base. Revisa los campos marcados.'
  }

  if (error?.code === '42501') {
    return 'Tu sesión no tiene permisos para guardar propiedades. Vuelve a iniciar sesión.'
  }

  if (error?.code === 'PGRST116') {
    return 'La propiedad ya no existe. Puede que se haya eliminado en otra pestaña.'
  }

  return 'No pudimos guardar los cambios. Revisa la conexión e inténtalo de nuevo.'
}

export function getImageUploadErrorMessage(error) {
  const message = String(error?.message ?? '').toLowerCase()

  if (message.includes('bucket not found')) {
    return 'El espacio de fotografías no está creado. Ejecuta el SQL de Storage en Supabase.'
  }

  if (
    message.includes('row-level security') ||
    message.includes('not authorized') ||
    error?.statusCode === '403'
  ) {
    return 'Tu sesión no tiene permisos para subir fotografías. Comprueba que tu cuenta sea administradora.'
  }

  if (
    message.includes('maximum allowed size') ||
    message.includes('too large') ||
    message.includes('exceeded')
  ) {
    return 'La fotografía supera el límite de 5 MB.'
  }

  return 'No pudimos subir la fotografía. Revisa tu conexión e inténtalo de nuevo.'
}
