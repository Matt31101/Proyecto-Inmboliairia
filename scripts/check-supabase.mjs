/**
 * Comprueba que las variables de .env.local apunten a un proyecto
 * de Supabase válido y que la clave sea pública (anon/publishable).
 *
 * Uso: npm run supabase:check
 */
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import process from 'node:process'

const envPath = resolve(process.cwd(), '.env.local')

if (!existsSync(envPath)) {
  console.error('❌ No existe el archivo .env.local.')
  console.error('   Copia .env.example a .env.local y completa los valores.')
  process.exit(1)
}

// Node carga el archivo en process.env sin dependencias adicionales.
process.loadEnvFile(envPath)

const url = process.env.VITE_SUPABASE_URL?.trim().replace(/\/+$/, '')
const key = process.env.VITE_SUPABASE_ANON_KEY?.trim()

if (!url || !key) {
  console.error('❌ Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en .env.local.')
  console.error('   Los valores están en Supabase > Project Settings > API.')
  process.exit(1)
}

try {
  const parsed = new URL(url)
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('La URL debe empezar por https://')
  }
} catch {
  console.error(`❌ VITE_SUPABASE_URL no es una URL válida: ${url}`)
  process.exit(1)
}

/**
 * Detecta claves secretas para evitar que se usen por error en el frontend.
 * Las claves nuevas pueden ser sb_publishable_... o sb_secret_...
 * Las anteriores son JWT: el rol viaja en la segunda parte del token.
 */
function readKeyRole(value) {
  if (value.startsWith('sb_secret_')) return 'service_role'
  if (value.startsWith('sb_publishable_')) return 'anon'

  const parts = value.split('.')
  if (parts.length !== 3) return null

  try {
    const payload = JSON.parse(
      Buffer.from(parts[1], 'base64url').toString('utf8'),
    )
    return payload.role ?? null
  } catch {
    return null
  }
}

const role = readKeyRole(key)

if (role === 'service_role') {
  console.error('❌ PELIGRO: esa es la clave service_role (secreta).')
  console.error('   No debe usarse en el frontend. Usa la clave anon o publishable.')
  process.exit(1)
}

if (role && role !== 'anon') {
  console.warn(`⚠️  La clave tiene el rol "${role}". Revisa que no sea una clave privada.`)
}

try {
  const response = await fetch(`${url}/auth/v1/settings`, {
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
    },
    signal: AbortSignal.timeout(15000),
  })

  if (!response.ok) {
    console.error(`❌ Supabase respondió con el estado ${response.status}.`)
    if (response.status === 401 || response.status === 403) {
      console.error('   Revisa que la clave sea la anon/publishable del proyecto.')
    } else if (response.status === 404) {
      console.error('   Revisa que la URL sea la del proyecto (sin /rest/v1).')
    }
    process.exit(1)
  }

  console.log('✅ Conexión correcta con Supabase.')
  console.log(`   Proyecto: ${url}`)
  console.log('   Clave pública válida (anon/publishable).')
  console.log('   Ejecuta npm run db:check para revisar tablas y políticas RLS.')
} catch (error) {
  console.error('❌ No se pudo conectar con Supabase.')
  console.error(`   ${error.message}`)
  console.error('   Revisa tu conexión a internet y la URL del proyecto.')
  process.exit(1)
}
