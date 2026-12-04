/**
 * Comprueba que las tablas existan y que RLS oculte las propiedades
 * que no están disponibles.
 *
 * Uso: npm run db:check
 */
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import process from 'node:process'

const envPath = resolve(process.cwd(), '.env.local')

if (!existsSync(envPath)) {
  console.error('❌ No existe .env.local. Ejecuta primero npm run supabase:check.')
  process.exit(1)
}

process.loadEnvFile(envPath)

const url = process.env.VITE_SUPABASE_URL?.trim().replace(/\/+$/, '')
const key = process.env.VITE_SUPABASE_ANON_KEY?.trim()

if (!url || !key) {
  console.error('❌ Faltan las variables de Supabase en .env.local.')
  process.exit(1)
}

const headers = {
  apikey: key,
  Authorization: `Bearer ${key}`,
}

try {
  const response = await fetch(
    `${url}/rest/v1/properties?select=id,slug,title,status&order=created_at.desc`,
    { headers },
  )

  if (response.status === 404) {
    console.error('❌ La tabla public.properties todavía no existe.')
    console.error('   Ejecuta el esquema de supabase/migrations en el SQL Editor.')
    process.exit(1)
  }

  if (!response.ok) {
    console.error(`❌ Supabase respondió con el estado ${response.status}.`)
    console.error(`   ${(await response.text()).slice(0, 300)}`)
    process.exit(1)
  }

  const rows = await response.json()
  const hiddenByRls = rows.filter((row) => row.status !== 'disponible')

  console.log(`✅ Base de datos conectada. ${rows.length} propiedades visibles.`)

  if (rows.length === 0) {
    console.warn('⚠️  No hay propiedades. Ejecuta supabase/seed.sql para cargar los datos iniciales.')
  } else {
    console.log('✅ Las propiedades disponibles se leen correctamente.')
  }

  if (hiddenByRls.length > 0) {
    console.error('❌ RLS no está ocultando las propiedades no disponibles.')
    console.error(`   Filas expuestas: ${hiddenByRls.map((row) => row.slug).join(', ')}`)
    process.exit(1)
  }

  console.log('✅ RLS oculta las propiedades vendidas, alquiladas o reservadas.')
} catch (error) {
  console.error('❌ No se pudo consultar la base de datos.')
  console.error(`   ${error.message}`)
  process.exit(1)
}
