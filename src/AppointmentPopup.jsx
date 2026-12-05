import { useEffect, useState } from 'react'
import NativeModal from './NativeModal'
import { canOfferAppointment, isAppointmentLink, popupInterval } from './appointmentRules'
import { professional, storageKeys } from './siteConfig'

let shownInMemory = false
let contactedInMemory = false
function read(storage, key) {
  try { return storage.getItem(key) } catch { return null }
}
function write(storage, key, value) {
  try { storage.setItem(key, value) } catch { /* Interface control remains in memory. */ }
}

export default function AppointmentPopup({ home, consentResolved, preferencesOpen }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    let local, session
    try { local = window.localStorage; session = window.sessionStorage } catch { /* No persistence. */ }
    function contact(event) {
      const link = event.target.closest?.('a[href]')
      if (!link || !isAppointmentLink(link.href)) return
      contactedInMemory = true
      write(session, storageKeys.contact, '1')
    }
    document.addEventListener('click', contact, true)
    if (!home) return () => document.removeEventListener('click', contact, true)
    function check() {
      if (shownInMemory) return
      const mapElement = document.querySelector('#localizacao .clinic-map-observer')
      const bounds = mapElement?.getBoundingClientRect()
      const mapVisible = Boolean(bounds && bounds.top < window.innerHeight * 0.85 && bounds.bottom > 0)
      const lastValue = read(local, storageKeys.popup)
      const lastShown = lastValue === null ? NaN : Number(lastValue)
      if (Number.isFinite(lastShown) && Date.now() - lastShown >= popupInterval) {
        try { local.removeItem(storageKeys.popup) } catch { /* Optional cleanup. */ }
      }
      const videoPlaying = [...document.querySelectorAll('video')].some((video) => !video.paused && !video.ended)
      const blocked = !consentResolved || preferencesOpen || Boolean(document.querySelector('[data-cookie-banner], dialog[open]')) || videoPlaying
      if (!canOfferAppointment({ now: Date.now(), mapVisible, lastShown, home, visible: document.visibilityState === 'visible', blocked, contacted: contactedInMemory || read(session, storageKeys.contact) === '1' })) return
      shownInMemory = true
      write(local, storageKeys.popup, String(Date.now()))
      setOpen(true)
    }
    const mapElement = document.querySelector('#localizacao .clinic-map-observer')
    const observer = new IntersectionObserver(check, { rootMargin: '0px 0px -15% 0px' })
    if (mapElement) observer.observe(mapElement)
    const timer = window.setInterval(check, 1000)
    window.addEventListener('scroll', check, { passive: true })
    document.addEventListener('visibilitychange', check)
    check()
    return () => {
      observer.disconnect()
      clearInterval(timer)
      window.removeEventListener('scroll', check)
      document.removeEventListener('visibilitychange', check)
      document.removeEventListener('click', contact, true)
    }
  }, [home, consentResolved, preferencesOpen])

  if (!open || !home) return null
  return <NativeModal className="appointment-popup" labelledBy="appointment-popup-title" onClose={() => setOpen(false)}>{(close) => <div className="appointment-popup-layout">
    <img className="appointment-popup-photo" src={professional.photo} alt="Dra. Anathania Amim sorrindo durante o atendimento" />
    <div className="appointment-popup-copy"><h2 id="appointment-popup-title">Que tal dar o <strong>primeiro passo?</strong></h2><p>Vamos conversar sobre o seu sorriso e conhecer as possibilidades de cuidado para você.</p>
      <a className="appointment-popup-button" href={professional.whatsapp} target="_blank" rel="noreferrer" onClick={close}><img src="/whatsapp.png" alt="" />Agende sua consulta</a>
      <button className="appointment-popup-continue" type="button" onClick={close}>Continuar navegando</button>
      <p className="appointment-popup-registration">{professional.name} | {professional.registration}</p>
    </div>
  </div>}</NativeModal>
}
