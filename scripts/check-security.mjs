/**
 * Revisa que el código fuente no incluya referencias a claves secretas y,
 * opcionalmente, prueba políticas RLS en un proyecto Supabase desechable.
 *
 * Por defecto no realiza solicitudes a Supabase. Las pruebas remotas requieren
 * INMOBILIARIA_SECURITY_TEST_URL, INMOBILIARIA_SECURITY_TEST_KEY y la
 * confirmación INMOBILIARIA_SECURITY_TEST_CONFIRM=BASE_DE_PRUEBA_DESECHABLE.
 * La URL de prueba debe ser distinta a la configurada en .env.local.
 *
 * Uso: npm run security:check
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import process from 'node:process'

function scanSourceForSecrets(dir) {
  const hits = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory()) {
      hits.push(...scanSourceForSecrets(fullPath))
    } else if (/\.(js|jsx|ts|tsx|html)$/.test(entry.name)) {
      const content = readFileSync(fullPath, 'utf8')
      if (/sb_secret_|SUPABASE_SERVICE_ROLE_KEY/i.test(content)) {
        hits.push(fullPath)
      }
    }
  }
  return hits
}

const secretHits = scanSourceForSecrets(resolve(process.cwd(), 'src'))
if (secretHits.length > 0) {
  console.error('❌ Se encontraron referencias a claves secretas en src/:', secretHits)
  process.exit(1)
}
console.log('✅ Sin referencias a service_role o sb_secret en src/.')

const url = process.env.INMOBILIARIA_SECURITY_TEST_URL?.trim().replace(/\/+$/, '')
const key = process.env.INMOBILIARIA_SECURITY_TEST_KEY?.trim()
const confirmation = process.env.INMOBILIARIA_SECURITY_TEST_CONFIRM

if (!url && !key && !confirmation) {
  console.log('ℹ️ Pruebas RLS remotas omitidas para proteger los datos del proyecto configurado.')
  console.log('   Solo se ejecutaron las comprobaciones locales del código fuente.')
  process.exit(0)
}

if (!url || !key || confirmation !== 'BASE_DE_PRUEBA_DESECHABLE') {
  console.error('❌ Para las pruebas remotas hacen falta URL, clave anon y confirmación de una base desechable.')
  process.exit(1)
}

if (!existsSync(resolve(process.cwd(), '.env.local'))) {
  console.error('❌ No se puede comprobar que la URL de prueba sea distinta a la de .env.local.')
  process.exit(1)
}

const appEnv = readFileSync(resolve(process.cwd(), '.env.local'), 'utf8')
const appUrlLine = appEnv.match(/^\s*VITE_SUPABASE_URL\s*=\s*([^\r\n#]+)/m)?.[1]?.trim()
const appUrl = appUrlLine?.replace(/^['"]|['"]$/g, '').replace(/\/+$/, '')

let parsedTestUrl
try {
  parsedTestUrl = new URL(url)
  if (parsedTestUrl.protocol !== 'https:') throw new Error()
} catch {
  console.error('❌ La URL del proyecto de prueba debe ser una URL HTTPS válida.')
  process.exit(1)
}

try {
  if (appUrl && new URL(appUrl).host === parsedTestUrl.host) {
    console.error('❌ La URL de prueba coincide con la base configurada en .env.local. No se enviaron solicitudes.')
    process.exit(1)
  }
} catch (error) {
  if (error.message.includes('coincide')) process.exit(1)
  console.error('❌ No se pudo comparar la URL de prueba con .env.local.')
  process.exit(1)
}

function readKeyRole(value) {
  if (value.startsWith('sb_secret_')) return 'service_role'
  if (value.startsWith('sb_publishable_')) return 'anon'

  const parts = value.split('.')
  if (parts.length !== 3) return null

  try {
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'))
    return payload.role ?? null
  } catch {
    return null
  }
}

const role = readKeyRole(key)
if (role === 'service_role' || key.includes('service_role') || key.startsWith('sb_secret_')) {
  console.error('❌ La clave del proyecto de prueba debe ser pública (anon/publishable), nunca secreta.')
  process.exit(1)
}
if (role && role !== 'anon') {
  console.error('❌ La clave del proyecto de prueba no tiene el rol anon.')
  process.exit(1)
}

const headers = {
  apikey: key,
  Authorization: `Bearer ${key}`,
  'Content-Type': 'application/json',
}

async function run() {
  // Estas solicitudes pueden crear o modificar datos si RLS está mal configurado.
  // Solo se envían después de exigir una base desechable y comparar su URL.
  const readInquiries = await fetch(`${url}/rest/v1/inquiries?select=id,email`, { headers })
  if (readInquiries.ok) {
    const rows = await readInquiries.json()
    if (Array.isArray(rows) && rows.length > 0) {
      console.error('❌ RLS permitió leer consultas como usuario anónimo.')
      process.exit(1)
    }
  } else if (readInquiries.status !== 401 && readInquiries.status !== 403) {
    console.error(`❌ Respuesta inesperada leyendo inquiries: ${readInquiries.status}`)
    process.exit(1)
  }
  console.log('✅ El rol anon no puede leer consultas (inquiries).')

  const insertProperty = await fetch(`${url}/rest/v1/properties`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      slug: 'security-check-temp',
      title: 'Prueba seguridad',
      operation: 'venta',
      property_type: 'casa',
      price: 1000,
      location: 'Pocitos, Montevideo',
      city: 'Montevideo',
      area: 50,
    }),
  })
  if (insertProperty.ok) {
    console.error('❌ RLS permitió insertar en properties sin rol admin. La fila de prueba puede quedar en la base desechable.')
    process.exit(1)
  }
  console.log(`✅ Inserción en properties bloqueada para anon (HTTP ${insertProperty.status}).`)

  const forgedInquiry = await fetch(`${url}/rest/v1/inquiries`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      name: 'Test RLS',
      email: 'test-rls@ejemplo.com',
      message: 'Mensaje de verificación de política RLS.',
      status: 'contactada',
    }),
  })
  if (forgedInquiry.ok) {
    console.error('❌ RLS permitió crear consulta con estado forzado. La fila de prueba puede quedar en la base desechable.')
    process.exit(1)
  }
  console.log(`✅ Inserción en inquiries con estado forzado bloqueada (HTTP ${forgedInquiry.status}).`)

  const patchProperty = await fetch(`${url}/rest/v1/properties?id=eq.1`, {
    method: 'PATCH',
    headers: { ...headers, Prefer: 'return=representation' },
    body: JSON.stringify({ title: 'Manipulado' }),
  })
  if (patchProperty.ok) {
    const updated = await patchProperty.json()
    if (Array.isArray(updated) && updated.length > 0) {
      console.error('❌ RLS permitió modificar properties como anon. La fila de prueba puede quedar alterada en la base desechable.')
      process.exit(1)
    }
  }
  console.log('✅ Actualización de properties bloqueada para anon.')
}

run().catch((error) => {
  console.error('❌ Error ejecutando security:check:', error.message)
  process.exit(1)
})
