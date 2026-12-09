import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { normalizePhone, validateInquiry } from '../src/lib/inquiryValidation.js'

describe('inquiryValidation', () => {
  it('normaliza teléfonos vacíos a null y recorta espacios', () => {
    assert.equal(normalizePhone(''), null)
    assert.equal(normalizePhone('   '), null)
    assert.equal(normalizePhone(null), null)
    assert.equal(normalizePhone('  +598 99 123 456  '), '+598 99 123 456')
  })

  it('acepta una consulta válida con o sin teléfono', () => {
    assert.deepEqual(
      validateInquiry({
        name: 'María Pérez',
        email: 'maria@correo.com',
        phone: '',
        message: 'Quisiera coordinar una visita esta semana.',
      }),
      {},
    )

    assert.deepEqual(
      validateInquiry({
        name: 'Juan',
        email: 'juan@ejemplo.com.uy',
        phone: '+598 99 000 111',
        message: 'Me interesa conocer más detalles de la propiedad.',
      }),
      {},
    )
  })

  it('rechaza campos inválidos y respeta límites de base de datos', () => {
    const emptyErrors = validateInquiry({
      name: 'A',
      email: 'invalido',
      phone: '123',
      message: 'Corto',
    })
    assert.ok(emptyErrors.name)
    assert.ok(emptyErrors.email)
    assert.ok(emptyErrors.phone)
    assert.ok(emptyErrors.message)

    const overflowErrors = validateInquiry({
      name: 'a'.repeat(101),
      email: `${'a'.repeat(245)}@ejemplo.com`,
      phone: '9'.repeat(41),
      message: 'x'.repeat(2001),
    })
    assert.ok(overflowErrors.name)
    assert.ok(overflowErrors.email)
    assert.ok(overflowErrors.phone)
    assert.ok(overflowErrors.message)
  })
})
