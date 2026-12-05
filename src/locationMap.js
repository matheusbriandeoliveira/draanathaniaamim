export const clinicAddress = 'Rua Quatro de Abril, 735, Centro, Marília, SP, Brasil'
export const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=Rua+Quatro+de+Abril+735+Centro+Marilia+SP'
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinicAddress)}`
export const embeddedMapUrl = `https://www.google.com/maps?q=${encodeURIComponent(clinicAddress)}&z=17&hl=pt-BR&output=embed`

let apiPromise

export function loadGoogleMaps(key) {
  if (window.google?.maps?.importLibrary) return Promise.resolve(window.google.maps)
  if (apiPromise) return apiPromise
  apiPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    const timer = window.setTimeout(() => fail(), 15000)
    function fail() {
      clearTimeout(timer)
      script.remove()
      delete window.__anathaniaMapsReady
      reject(new Error('Google Maps indisponível'))
    }
    window.__anathaniaMapsReady = () => {
      clearTimeout(timer)
      delete window.__anathaniaMapsReady
      resolve(window.google.maps)
    }
    const previousAuthFailure = window.gm_authFailure
    window.gm_authFailure = () => {
      window.dispatchEvent(new Event('anathania-maps-auth-failure'))
      previousAuthFailure?.()
      fail()
    }
    const parameters = new URLSearchParams({ key, loading: 'async', callback: '__anathaniaMapsReady', v: 'weekly', language: 'pt-BR', region: 'BR' })
    script.src = `https://maps.googleapis.com/maps/api/js?${parameters}`
    script.async = true
    script.onerror = fail
    document.head.appendChild(script)
  })
  return apiPromise
}

export function preciseClinicResult(results) {
  return results.find((result) => {
    if (result.partial_match || !result.geometry?.location) return false
    const components = result.address_components || []
    const number = components.find((part) => part.types.includes('street_number'))
    const route = components.find((part) => part.types.includes('route'))
    const city = components.find((part) => part.types.includes('administrative_area_level_2') || part.types.includes('locality'))
    const normalizedRoute = route?.long_name.toLowerCase() || ''
    return number?.long_name === '735' && /\b(?:quatro|4) de abril\b/.test(normalizedRoute) && city?.long_name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase() === 'marilia'
  })
}
