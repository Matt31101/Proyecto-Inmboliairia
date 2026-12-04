import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

/**
 * Indica si las variables de entorno de Supabase están completas.
 * Mientras sea false, la app sigue funcionando con los datos de ejemplo.
 */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

/**
 * Cliente de Supabase (null si todavía no está configurado).
 * La clave que se usa aquí es la pública (anon/publishable).
 * La service_role NUNCA debe incluirse en el frontend.
 */
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

/**
 * Devuelve el cliente o un error claro si falta la configuración.
 * Se usará a partir de la Etapa 7, cuando la app consulte la base.
 */
export function getSupabaseClient() {
  if (!supabase) {
    throw new Error(
      'Supabase no está configurado. Copia .env.example a .env.local y completa VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.',
    )
  }

  return supabase
}
