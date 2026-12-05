import { useEffect } from 'react'
import App from './App'
import Footer from './Footer'
import LegalPage from './LegalPage'
import CookieBanner from './CookieControls'
import AppointmentPopup from './AppointmentPopup'
import { PrivacyProvider, usePrivacy } from './PrivacyContext'
import { legalConfig, professional, routeMeta } from './siteConfig'
import './Privacy.css'

function SiteContent() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const { consent } = usePrivacy()
  const home = path === '/'
  const preferences = path === '/preferencias-de-cookies'
  useEffect(() => {
    const meta = routeMeta[path]
    document.title = home ? routeMeta['/'].title : `${meta?.title || 'Página não encontrada'} | ${professional.name}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta?.description || 'Dra. Anathania Amim')
    let robots = document.querySelector('meta[name="robots"]')
    if (!robots) { robots = document.createElement('meta'); robots.name = 'robots'; document.head.appendChild(robots) }
    const draft = ['/privacidade', '/termos-de-uso', '/politica-de-cookies'].includes(path) && !legalConfig.approved
    robots.content = !meta || draft || preferences ? 'noindex,follow' : 'index,follow'
  }, [home, path, preferences])
  return <>
    {home ? <App /> : <LegalPage path={path} />}
    <Footer />
    <CookieBanner preferencesPage={preferences} />
    <AppointmentPopup home={home} consentResolved={Boolean(consent)} preferencesOpen={preferences} />
  </>
}
export default function SiteRoot() { return <PrivacyProvider><SiteContent /></PrivacyProvider> }
