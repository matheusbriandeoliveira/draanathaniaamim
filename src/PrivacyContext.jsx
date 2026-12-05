import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react'
import { createConsentStore } from './consentStore'
import { storageKeys } from './siteConfig'

const PrivacyContext = createContext(null)
let browserStore
function getStore() {
  if (!browserStore) {
    let storage
    try { storage = window.localStorage } catch { /* Memory-only choices still work. */ }
    browserStore = createConsentStore(storage)
  }
  return browserStore
}
export function PrivacyProvider({ children }) {
  const store = getStore()
  const consent = useSyncExternalStore(store.subscribe, store.getSnapshot, () => null)
  const [storageWarning, setStorageWarning] = useState(false)
  useEffect(() => {
    function synchronize(event) {
      if (event.key !== storageKeys.consent && event.key !== null) return
      const wasFunctional = store.getSnapshot()?.categories.functional
      store.restore(event.newValue)
      if (wasFunctional && !store.getSnapshot()?.categories.functional) window.location.reload()
    }
    window.addEventListener('storage', synchronize)
    return () => window.removeEventListener('storage', synchronize)
  }, [store])
  function save(categories) {
    const wasFunctional = store.getSnapshot()?.categories.functional
    setStorageWarning(!store.save(categories))
    // Reload after revocation to stop code already executed in the browser by Google.
    if (wasFunctional && !categories.functional) window.location.reload()
  }
  return <PrivacyContext.Provider value={{ consent, save, storageWarning }}>{children}</PrivacyContext.Provider>
}
export function usePrivacy() { return useContext(PrivacyContext) }
