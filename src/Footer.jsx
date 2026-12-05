import { useEffect, useRef } from 'react'
import { professional } from './siteConfig'
import './Footer.css'

const learnLinks = [['Início', '/#inicio'], ['Sobre mim', '/#sobre-mim'], ['Tratamentos', '/#tratamentos'], ['Blog & Mídia', '/blog-e-midia']]
export default function Footer() {
  const root = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => document.body.classList.toggle('footer-in-view', entry.isIntersecting))
    observer.observe(root.current)
    return () => { observer.disconnect(); document.body.classList.remove('footer-in-view') }
  }, [])
  return <footer ref={root} className="site-footer"><div className="site-footer-container">
    <div className="footer-brand">
      <a href="/#inicio" aria-label="Ir ao início"><img src="/logotipoRodape.png" alt={professional.name} loading="lazy" /></a>
      <p className="footer-registration">{professional.occupation} | {professional.registration}</p>
      <p className="footer-desktop-phrase">Odontologia que respeita sua essência e individualidade.</p>
      <p className="footer-mobile-phrase">Odontologia que respeita sua essência.</p>
      <nav className="footer-social" aria-label="Redes sociais e localização">
        <a href={professional.instagram} target="_blank" rel="noreferrer" aria-label="Instagram da Dra. Anathania">
          <span className="footer-contour-icon footer-instagram-icon" aria-hidden="true" />
        </a>
        <a href={professional.whatsapp} target="_blank" rel="noreferrer" aria-label="Conversar pelo WhatsApp"><span className="footer-contour-icon footer-whatsapp-icon" aria-hidden="true" />
        </a>
        <a href={professional.directions} target="_blank" rel="noreferrer" aria-label="Ver localização e como chegar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
        </a>
      </nav>
    </div>
    <div className="footer-mobile-professional"><p>{professional.name}</p><p>{professional.occupation} | {professional.registration}</p></div>
    <div className="footer-main">
      <nav aria-label="Navegação do rodapé"><h2>NAVEGAÇÃO</h2><ul>{learnLinks.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul></nav>
      <nav aria-label="Canais de contato"><h2>CONTATO</h2><ul>
        {professional.phones.map((phone) => <li key={phone.number}><a href={`tel:${phone.number}`}>{phone.display}</a></li>)}
        <li>{professional.city} · {professional.state}</li><li><a href={professional.directions} target="_blank" rel="noreferrer">Como chegar</a></li>
      </ul></nav>
    </div>
    <div className="footer-desktop-professional">
      <h2>RESPONSÁVEL PROFISSIONAL</h2>
      <p>{professional.fullName}</p>
      <p>{professional.occupation}</p>
      <p>{professional.registration}</p>
      <p>{professional.city} · {professional.state}</p>
    </div>
    <div className="footer-bottom">
      <nav aria-label="Informações legais"><a href="/privacidade">Privacidade</a><a href="/termos-de-uso">Termos</a><a href="/politica-de-cookies">Cookies</a><a href="/preferencias-de-cookies">Preferências</a></nav>
      <p>© {new Date().getFullYear()} {professional.name}. Todos os direitos reservados.</p>
      <a className="footer-credit" href="https://api.whatsapp.com/send/?phone=5514991749010&text&type=phone_number&app_absent=0" target="_blank" rel="noreferrer"><span>Desenvolvido por</span> <strong>Venovra</strong></a>
    </div>
  </div></footer>
}
