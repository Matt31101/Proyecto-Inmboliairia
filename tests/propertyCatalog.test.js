import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { availableProperties } from '../src/data/properties.js'
import {
  filterAndSortProperties,
  hasActiveFilters,
  initialFilters,
  readFiltersFromParams,
} from '../src/lib/propertyCatalog.js'

describe('propertyCatalog', () => {
  it('lee filtros válidos desde URLSearchParams y descarta valores inválidos', () => {
    const valid = readFiltersFromParams(
      new URLSearchParams('operacion=alquiler&tipo=atico&zona=%20Pocitos%20'),
    )
    assert.deepEqual(valid, {
      ...initialFilters,
      query: 'Pocitos',
      operation: 'alquiler',
      propertyType: 'atico',
    })

    const invalid = readFiltersFromParams(
      new URLSearchParams('operacion=permuta&tipo=castillo'),
    )
    assert.deepEqual(invalid, initialFilters)
  })

  it('detecta correctamente si hay filtros activos', () => {
    assert.equal(hasActiveFilters(initialFilters), false)
    assert.equal(hasActiveFilters({ ...initialFilters, sort: 'precio-asc' }), false)
    assert.equal(hasActiveFilters({ ...initialFilters, query: 'Pocitos' }), true)
    assert.equal(hasActiveFilters({ ...initialFilters, operation: 'venta' }), true)
    assert.equal(hasActiveFilters({ ...initialFilters, bedrooms: '2' }), true)
    assert.equal(hasActiveFilters({ ...initialFilters, minPrice: '1000' }), true)
  })

  it('filtra texto ignorando tildes y mayúsculas', () => {
    const aticos = filterAndSortProperties(availableProperties, {
      ...initialFilters,
      query: 'atico',
    })
    assert.ok(aticos.length >= 1)
    assert.ok(
      aticos.every((item) =>
        `${item.title} ${item.location} ${item.propertyType}`
          .toLowerCase()
          .includes('atico'),
      ),
    )

    const rodo = filterAndSortProperties(availableProperties, {
      ...initialFilters,
      query: 'RODO',
    })
    assert.ok(rodo.length >= 1)
  })

  it('filtra por operación, tipo, dormitorios y rango de precio', () => {
    const results = filterAndSortProperties(availableProperties, {
      ...initialFilters,
      operation: 'venta',
      propertyType: 'casa',
      bedrooms: '3',
      minPrice: '10000000',
      maxPrice: '20000000',
    })
    assert.ok(results.length >= 1)
    for (const item of results) {
      assert.equal(item.operation, 'venta')
      assert.equal(item.propertyType, 'casa')
      assert.ok(item.bedrooms >= 3)
      assert.ok(item.price >= 10000000 && item.price <= 20000000)
    }
  })

  it('ordena por precio ascendente, descendente y superficie sin mutar el array original', () => {
    const snapshot = [...availableProperties]
    const asc = filterAndSortProperties(availableProperties, {
      ...initialFilters,
      sort: 'precio-asc',
    })
    for (let i = 1; i < asc.length; i += 1) {
      assert.ok(asc[i].price >= asc[i - 1].price)
    }

    const desc = filterAndSortProperties(availableProperties, {
      ...initialFilters,
      sort: 'precio-desc',
    })
    for (let i = 1; i < desc.length; i += 1) {
      assert.ok(desc[i].price <= desc[i - 1].price)
    }

    const byArea = filterAndSortProperties(availableProperties, {
      ...initialFilters,
      sort: 'superficie',
    })
    for (let i = 1; i < byArea.length; i += 1) {
      assert.ok(byArea[i].area <= byArea[i - 1].area)
    }

    assert.deepEqual(availableProperties, snapshot)
  })
})
