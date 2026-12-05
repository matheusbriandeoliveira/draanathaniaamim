import assert from 'node:assert/strict'
import test from 'node:test'
import { canOfferAppointment, isAppointmentLink, popupInterval } from './appointmentRules.js'

const eligible = { now: 1000000, lastShown: NaN, faqVisible: true }
test('offers only while the FAQ section is visible', () => {
  assert.equal(canOfferAppointment(eligible), true)
  assert.equal(canOfferAppointment({ ...eligible, faqVisible: false }), false)
  assert.equal(canOfferAppointment({ now: eligible.now, lastShown: NaN }), false)
})

test('suppresses on contact, blocked interfaces, internal pages and hidden tabs', () => {
  for (const overrides of [{ contacted: true }, { blocked: true }, { home: false }, { visible: false }]) assert.equal(canOfferAppointment({ ...eligible, ...overrides }), false)
})
test('seven-day frequency is enforced including its exact boundary', () => {
  const base = { ...eligible, now: popupInterval * 2, arrival: 0 }
  assert.equal(canOfferAppointment({ ...base, lastShown: base.now - popupInterval + 1 }), false)
  assert.equal(canOfferAppointment({ ...base, lastShown: base.now - popupInterval }), true)
  assert.equal(canOfferAppointment({ ...base, lastShown: base.now + 1 }), false)
})
test('detects all actual contact link types without confusing lookalike domains', () => {
  for (const href of ['https://wa.me/5514997656912', 'https://api.whatsapp.com/send/?phone=5514997656912', 'tel:+5514997656912']) assert.equal(isAppointmentLink(href), true)
  assert.equal(isAppointmentLink('https://wa.me.example.org/'), false)
  assert.equal(isAppointmentLink('https://www.instagram.com/dra.anathania_amim/'), false)
})
