import { Fragment, useEffect, useRef, useState } from 'react'
import { usePhysicalMotion } from './usePhysicalMotion'
import './App.css'
import Header from './Header'
import TreatmentMarquee from './TreatmentMarquee'
import AboutSection from './AboutSection'
import TreatmentsSection from './TreatmentsSection'
import ClinicalExperiences from './ClinicalExperiences'
import PatientJourney from './PatientJourney'
import LocationSection from './LocationSection'
import FaqSection from './FaqSection'
import FinalCta from './FinalCta'
import './HeroEntrance.css'

function RevealWords({ text, offset = 0 }) {
  return text.split(' ').map((word, index) => (
    <Fragment key={`${index}-${word}`}>
      {index > 0 ? ' ' : null}
      <i className="hero-word" style={{ '--word-index': offset + index }}>{word}</i>
    </Fragment>
  ))
}

function App() {
  const [preloading, setPreloading] = useState(true)
  const [showFloatingWhatsapp, setShowFloatingWhatsapp] = useState(false)
  const heroRef = useRef(null)
  const motionRoot = usePhysicalMotion()

  useEffect(() => {
    const copy = heroRef.current.querySelector('.hero-copy')
    let hasLeft = false
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        hasLeft = true
        copy.classList.add('is-returning', 'is-words-hidden')
      } else if (hasLeft && entry.intersectionRatio >= 0.1) {
        copy.classList.remove('is-words-hidden')
      }
    }, { threshold: [0, 0.1] })
    observer.observe(copy)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setShowFloatingWhatsapp(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0)
    }, { threshold: 0 })
    observer.observe(heroRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <main className={`hero-shell${preloading ? ' is-preloading' : ''}`} ref={motionRoot}>
      {preloading && (
        <div className="brand-preloader" role="status" aria-label="Carregando o site"
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setPreloading(false)
          }}>
          <img src="/logotipo.png" alt="Dra. Anathania Amim" fetchPriority="high" />
        </div>
      )}
      <section ref={heroRef} className="hero-panel" inert={preloading} aria-label="Apresentação da Dra. Anathania Amim">
        <Header />

        <div className="hero-copy">
          <div className="hero-heading">
          <div className="professional-tag">CIRURGIÃ-DENTISTA | CROSP 142619</div>
          <h1>
            <span><RevealWords text="Seu sorriso conta" /></span>
            <span><RevealWords text="uma história." offset={3} /></span>
          </h1>
          </div>
          <p className="hero-subtitle">
            <span><RevealWords text="Te ajudo a expressar a beleza de ser" /></span>
            <span><RevealWords text="quem você é." offset={8} /></span>
          </p>
          <a
            className="hero-appointment"
            data-spring="interactive"
            href="https://wa.me/5514997656912?text=Olá%2C%20gostaria%20de%20agendar%20uma%20consulta."
            target="_blank"
            rel="noreferrer"
          >
            <img src="/whatsapp.png" alt="" />
            <span>Agende uma consulta</span>
          </a>
        </div>

        <a
          className="instagram-card"
          href="https://www.instagram.com/dra.anathania_amim/"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram da Dra. Anathania Amim"
        >
          <span className="profile-photo-wrap">
            <img className="profile-photo" src="/miniaturaFoto.png" alt="" />
            <img className="verified-badge" src="/verificado.png" alt="Verificado" />
          </span>
          <span className="instagram-copy">
            <span className="instagram-name">Dra. Anathania Amim</span>
            <span className="instagram-handle">@dra.anathania_amim</span>
          </span>
        </a>
      </section>
      <TreatmentMarquee />
      <AboutSection />
      <TreatmentsSection />
      <ClinicalExperiences />
      <PatientJourney />
      <FaqSection />
      <LocationSection />
      <FinalCta />
      <a
        className={`floating-whatsapp${showFloatingWhatsapp ? ' is-visible' : ''}`}
        aria-hidden={!showFloatingWhatsapp}
        tabIndex={showFloatingWhatsapp ? 0 : -1}
        href="https://wa.me/5514997656912?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta."
        target="_blank"
        rel="noreferrer"
        aria-label="Agendar uma consulta pelo WhatsApp"
      >
        <img src="/whatsapp.png" alt="" />
      </a>
    </main>
  )
}

export default App
