import { legalConfig, storageKeys } from './siteConfig.js'

export const defaultCategories = () => ({ essential: true, functional: false, analytics: false, marketing: false })
export function parseConsent(value) {
  try {
    const record = JSON.parse(value)
    if (record?.version !== legalConfig.policyVersion || !Number.isFinite(Date.parse(record.chosenAt))) return null
    if (typeof record.categories?.functional !== 'boolean') return null
    return { version: record.version, chosenAt: record.chosenAt, categories: { ...defaultCategories(), functional: record.categories.functional } }
  } catch { return null }
}

export function createConsentStore(storage, now = () => new Date()) {
  let snapshot
  try { snapshot = parseConsent(storage?.getItem(storageKeys.consent)) } catch { snapshot = null }
  const listeners = new Set()
  function emit() { listeners.forEach((listener) => listener()) }
  return {
    getSnapshot: () => snapshot,
    subscribe: (listener) => { listeners.add(listener); return () => listeners.delete(listener) },
    save(categories) {
      snapshot = { version: legalConfig.policyVersion, chosenAt: now().toISOString(), categories: { ...defaultCategories(), functional: categories.functional === true } }
      let persisted = true
      try { storage.setItem(storageKeys.consent, JSON.stringify(snapshot)) } catch { persisted = false }
      emit()
      return persisted
    },
    restore(value) { snapshot = parseConsent(value); emit() },
  }
}
