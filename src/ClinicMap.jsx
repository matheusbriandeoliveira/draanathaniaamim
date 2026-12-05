import { useEffect, useRef, useState } from 'react'
import { clinicAddress, embeddedMapUrl, loadGoogleMaps, mapsUrl, preciseClinicResult } from './locationMap'
import { usePrivacy } from './PrivacyContext'

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim()
const mapId = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID?.trim()

export default function ClinicMap() {
  const { consent, save } = usePrivacy()
  const allowed = consent?.categories.functional === true
  const container = useRef(null)
  const canvas = useRef(null)
  const [nearby, setNearby] = useState(false)
  const [fallback, setFallback] = useState(() => !apiKey || !mapId || (typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches))
  const [ready, setReady] = useState(false)
  const [interactive, setInteractive] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle('clinic-map-in-view', entry.isIntersecting)
      if (entry.isIntersecting && entry.intersectionRatio >= 0.05) setVisible(true)
      else if (!entry.isIntersecting) setVisible(false)
    }, { threshold: [0, 0.05] })
    observer.observe(container.current)
    return () => { observer.disconnect(); document.body.classList.remove('clinic-map-in-view') }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNearby(true); observer.disconnect() }
    }, { rootMargin: '1200px 0px' })
    observer.observe(container.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!nearby || fallback || !allowed) return
    let cancelled = false
    let map
    let marker
    let maps
    const mapElement = canvas.current
    const activateEmbed = () => { if (!cancelled) setFallback(true) }
    window.addEventListener('anathania-maps-auth-failure', activateEmbed)
    async function initialize() {
      try {
        maps = await loadGoogleMaps(apiKey)
        if (cancelled) return
        const [{ Map }, { AdvancedMarkerElement, PinElement }, { Geocoder }] = await Promise.all([
          maps.importLibrary('maps'), maps.importLibrary('marker'), maps.importLibrary('geocoding'),
        ])
        if (cancelled) return
        const response = await new Geocoder().geocode({ address: clinicAddress, region: 'BR', componentRestrictions: { country: 'BR' } })
        const result = preciseClinicResult(response.results)
        if (!result) throw new Error('Endereço exato não confirmado')
        if (cancelled) return
        map = new Map(mapElement, {
          center: result.geometry.location, zoom: 17, mapId,
          gestureHandling: 'cooperative', scrollwheel: false,
          mapTypeControl: false, streetViewControl: true, fullscreenControl: true,
          zoomControl: true, keyboardShortcuts: true,
        })
        const pin = new PinElement({ background: '#3D3E3D', borderColor: '#E0C469', glyphColor: '#E0C469', scale: 1.25 })
        marker = new AdvancedMarkerElement({ map, position: result.geometry.location, title: 'Dra. Anathania Amim — Rua Quatro de Abril, 735', content: pin })
        setReady(true)
      } catch { activateEmbed() }
    }
    initialize()
    return () => {
      cancelled = true
      window.removeEventListener('anathania-maps-auth-failure', activateEmbed)
      if (marker) marker.map = null
      if (map) maps.event.clearInstanceListeners(map)
      mapElement?.replaceChildren()
    }
  }, [nearby, fallback, allowed])

  return <div ref={container} className="clinic-map-observer">
    <div className={`clinic-map clinic-map-reveal${visible ? ' is-revealed' : ''}${interactive ? ' is-interactive' : ''}`}>
    {allowed && !fallback && <div ref={canvas} className="clinic-map-canvas" aria-label="Mapa interativo do consultório" />}
    {allowed && nearby && fallback && <iframe className="clinic-map-embed" src={embeddedMapUrl} title="Localização do consultório: Rua Quatro de Abril, 735, Centro, Marília/SP" allowFullScreen referrerPolicy="no-referrer-when-downgrade" tabIndex={interactive ? 0 : -1} onLoad={() => setReady(true)} />}
    {allowed && !ready && <div className="clinic-map-loading" role="status">Carregando mapa…</div>}
    {!allowed ? <div className="clinic-map-consent"><h3>Conheça nossa localização</h3><p>Ative o Google Maps para ver o mapa aqui. Isso permite conexões e tecnologias do Google. Você pode revogar em Preferências.</p><div className="privacy-actions"><button type="button" onClick={() => save({ ...consent?.categories, functional: true })}>Ativar Google Maps</button><a href={mapsUrl} target="_blank" rel="noreferrer">Abrir mapa externamente</a></div></div> : <>
      <a className="clinic-map-open" href={mapsUrl} target="_blank" rel="noreferrer">Abrir no Maps<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M10 5H5v14h14v-5" stroke="currentColor" strokeWidth="1.5" /></svg></a>
      {fallback && <button className="clinic-map-interaction" type="button" onClick={() => setInteractive(!interactive)} aria-pressed={interactive}>{interactive ? 'Desativar interação' : 'Interagir com o mapa'}</button>}
      <div className="clinic-map-caption"><strong>Dra. Anathania Amim</strong><span>Centro · Marília/SP</span></div>
    </>}
    </div>
  </div>
}
