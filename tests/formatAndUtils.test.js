import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { availableProperties } from '../src/data/properties.js'
import { buildZones } from '../src/data/siteContent.js'
import { formatPrice } from '../src/lib/format.js'
import { buildWhatsAppUrl } from '../src/lib/siteConfig.js'
import { generateSlug } from '../src/lib/slug.js'
import { normalizeText } from '../src/lib/text.js'

describe('utilidades públicas', () => {
  it('formatea precios en pesos uruguayos (UYU) y añade /mes en alquileres', () => {
    const sale = formatPrice(19500000, 'venta', 'UYU')
    assert.match(sale, /UYU/)
    assert.match(sale, /19\.500\.000/)
    assert.equal(sale.includes('/mes'), false)

    const rent = formatPrice(45000, 'alquiler', 'UYU')
    assert.match(rent, /UYU/)
    assert.match(rent, /45\.000\/mes$/)
  })

  it('normaliza tildes y genera slugs válidos para URL', () => {
    assert.equal(normalizeText('  Ático en Malvín  '), 'atico en malvin')
    assert.equal(
      generateSlug('Ático con terraza y jardín — Pocitos!'),
      'atico-con-terraza-y-jardin-pocitos',
    )
  })

  it('construye enlaces wa.me codificados correctamente', () => {
    const url = buildWhatsAppUrl('Hola, consulto por Casa en Pocitos')
    assert.ok(url.startsWith('https://wa.me/'))
    assert.ok(url.includes('?text=Hola%2C%20consulto%20por%20Casa%20en%20Pocitos'))
  })

  it('agrupa zonas desde el campo location ordenadas por cantidad', () => {
    const zones = buildZones(availableProperties)
    assert.ok(zones.length > 0 && zones.length <= 6)
    for (let i = 1; i < zones.length; i += 1) {
      assert.ok(zones[i - 1].count >= zones[i].count)
    }
  })
})
