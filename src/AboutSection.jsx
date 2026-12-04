import { useEffect, useRef, useState } from 'react'
import './AboutSection.css'
import ScrollWords from './ScrollWords'

export default function AboutSection() {
  const section = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setRevealed(true)
      else setRevealed(false)
    }, { threshold: 0, rootMargin: '0px 0px -12% 0px' })
    observer.observe(section.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={section} className={`about-section${revealed ? ' is-revealed' : ''}`} id="sobre-mim" aria-labelledby="about-title">
      <div className="about-layout">
        <div className="about-copy">
          <h2 id="about-title">
            <strong><ScrollWords text="Prazer, sou a" /></strong>
            <span><ScrollWords text="Dra. Anathania" /></span>
          </h2>
          <p className="about-credentials">Cirurgiã-dentista - (CRO-SP 142619)</p>
          <div className="about-story">
            <p>Minha história é marcada por sonhos, desafios, recomeços e conquistas. Encontrei na odontologia não apenas uma profissão, mas um propósito de vida.</p>
            <p>Formada pela Faculdade de Odontologia de Lins, dedico minha carreira à odontologia estética, unindo ciência, arte e tecnologia.</p>
            <p>Acredito que cada sorriso carrega uma história e merece um cuidado que respeite sua essência.</p>
          </div>
        </div>
        <img className="about-portrait" src="/miniaturaFoto.png" alt="Dra. Anathania sorrindo, vestindo um blazer branco"
          width="1254" height="1254" loading="lazy" decoding="async" />
      </div>
    </section>
  )
}
