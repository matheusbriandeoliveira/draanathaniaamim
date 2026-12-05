import assert from 'node:assert/strict'
import test from 'node:test'
import { createConsentStore, defaultCategories, parseConsent } from './consentStore.js'
import { legalConfig, storageKeys } from './siteConfig.js'

function memoryStorage() {
  const data = new Map()
  return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
}
test('no optional consent on first visit; accepting persists version and date', () => {
  const storage = memoryStorage()
  const store = createConsentStore(storage, () => new Date('2026-12-04T22:00:00Z'))
  assert.equal(store.getSnapshot(), null)
  assert.equal(store.save({ functional: true, analytics: true, marketing: true }), true)
  assert.equal(store.getSnapshot().version, legalConfig.policyVersion)
  assert.equal(store.getSnapshot().chosenAt, '2026-12-04T22:00:00.000Z')
  assert.deepEqual(store.getSnapshot().categories, { essential: true, functional: true, analytics: false, marketing: false })
  assert.deepEqual(createConsentStore(storage).getSnapshot(), store.getSnapshot())
})
test('rejecting and revoking disable the functional category; subscribers are notified', () => {
  const store = createConsentStore(memoryStorage())
  let changes = 0
  const unsubscribe = store.subscribe(() => changes++)
  store.save({ functional: true })
  store.save(defaultCategories())
  assert.equal(store.getSnapshot().categories.functional, false)
  assert.equal(changes, 2)
  unsubscribe()
})
test('corrupt, obsolete and incomplete records request a new choice', () => {
  assert.equal(parseConsent('invalid'), null)
  assert.equal(parseConsent(JSON.stringify({ version: 'old', chosenAt: new Date().toISOString(), categories: { functional: true } })), null)
  assert.equal(parseConsent(JSON.stringify({ version: legalConfig.policyVersion, chosenAt: 'invalid', categories: { functional: true } })), null)
  assert.equal(parseConsent(JSON.stringify({ version: legalConfig.policyVersion, chosenAt: new Date().toISOString(), categories: {} })), null)
})
test('storage failure still allows an in-memory choice without treating it as persisted', () => {
  const store = createConsentStore({ getItem() { throw Error('blocked') }, setItem() { throw Error('blocked') } })
  assert.equal(store.getSnapshot(), null)
  assert.equal(store.save(defaultCategories()), false)
  assert.equal(store.getSnapshot().categories.functional, false)
})
test('other-tab updates replace or clear consent', () => {
  const storage = memoryStorage()
  const store = createConsentStore(storage)
  store.save({ functional: true })
  const other = createConsentStore(memoryStorage())
  other.restore(storage.getItem(storageKeys.consent))
  assert.equal(other.getSnapshot().categories.functional, true)
  other.restore(null)
  assert.equal(other.getSnapshot(), null)
})
