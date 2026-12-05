import assert from 'node:assert/strict'
import test from 'node:test'
import { directionsUrl, embeddedMapUrl, preciseClinicResult } from './locationMap.js'

function result(overrides = {}) {
  return {
    geometry: { location: { lat: () => 0, lng: () => 0 } },
    address_components: [
      { types: ['street_number'], long_name: '735' },
      { types: ['route'], long_name: 'Rua Quatro de Abril' },
      { types: ['administrative_area_level_2'], long_name: 'Marília' },
    ],
    ...overrides,
  }
}

test('uses the requested address in directions and the embedded fallback', () => {
  assert.equal(new URL(directionsUrl).searchParams.get('destination'), 'Rua Quatro de Abril 735 Centro Marilia SP')
  assert(new URL(embeddedMapUrl).searchParams.get('q').includes('735'))
  assert.equal(new URL(embeddedMapUrl).searchParams.get('output'), 'embed')
})

test('accepts the exact geocoded address and rejects partial or incomplete results', () => {
  const exact = result()
  assert.equal(preciseClinicResult([exact]), exact)
  assert.equal(preciseClinicResult([result({ partial_match: true })]), undefined)
  assert.equal(preciseClinicResult([result({ geometry: {} })]), undefined)
  assert.equal(preciseClinicResult([result({ address_components: [] })]), undefined)
})

test('rejects a result on another street, at another number, or in another city', () => {
  for (const index of [0, 1, 2]) {
    const wrong = result()
    wrong.address_components[index].long_name = ['736', 'Rua Outra', 'Outra cidade'][index]
    assert.equal(preciseClinicResult([wrong]), undefined)
  }
})
