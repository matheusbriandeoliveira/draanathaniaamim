import { useEffect, useRef, useState } from 'react'
import './TreatmentsSection.css'
import ScrollWords from './ScrollWords'
import TreatmentModal from './TreatmentModal'
import { professional } from './siteConfig'

const treatments = [
  ['Lentes Híbridas', 'lentes-hibridas', 'tratamento-2.png'],
  ['Facetas de Porcelana', 'facetas-de-porcelana', 'tratamento-3.png'],
  ['Clareamento Dental', 'clareamento-dental', 'tratamento-4.png'],
  ['Implantes Dentários', 'implantes-dentarios', 'tratamento-5.png'],
  ['Harmonização Orofacial', 'harmonizacao-orofacial', 'tratamento-6.png'],
]

export default function TreatmentsSection() {
  const track = useRef(null)
  const [position, setPosition] = useState(0)
  const [last, setLast] = useState(0)
  const [selectedTreatment, setSelectedTreatment] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.12).forEach((entry, index) => {
        entry.target.style.setProperty('--reveal-delay', `${index * 140}ms`)
        entry.target.classList.add('is-revealed')
      })
      entries.filter((entry) => !entry.isIntersecting).forEach((entry) => {
        entry.target.style.setProperty('--reveal-delay', '0ms')
        entry.target.classList.remove('is-revealed')
      })
    }, { threshold: [0, 0.12] })
    track.current.querySelectorAll('.treatment-item').forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const element = track.current
    const update = () => {
      const step = element.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(element).gap)
      setPosition(Math.round(element.scrollLeft / step))
      setLast(Math.round((element.scrollWidth - element.clientWidth) / step))
    }
    const observer = new ResizeObserver(update)
    observer.observe(element)
    element.addEventListener('scroll', update, { passive: true })
    update()
    return () => { observer.disconnect(); element.removeEventListener('scroll', update) }
  }, [])

  function navigate(direction) {
    const element = track.current
    const step = element.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(element).gap)
    const destination = Math.max(0, Math.min(last, position + direction))
    element.scrollTo({ left: destination * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return (
    <section className="treatments-section" id="tratamentos" aria-labelledby="treatments-title">
      <div className="treatments-container">
        <header className="treatments-heading">
          <p><ScrollWords text="Conheça as possibilidades para o seu sorriso." /></p>
          <h2 id="treatments-title"><ScrollWords text="Sorrisos únicos merecem cuidados únicos." /></h2>
        </header>
        <div className="treatments-track" ref={track} id="treatments-gallery" role="region" aria-label="Tratamentos disponíveis" aria-roledescription="carrossel">
          {treatments.map(([name, slug, image]) => (
            <div className="treatment-item" key={slug}>
            <button type="button" className="treatment-photo" onClick={() => setSelectedTreatment([name, slug, image])} aria-haspopup="dialog" aria-label={`Conheça o tratamento: ${name}`}>
              <img src={`/tratamentos/${image}`} alt="" loading="lazy" decoding="async" />
              <span className="treatment-plus" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.5" /></svg></span>
              <span className="treatment-name">{name}</span>
            </button>
            </div>
          ))}
        </div>
        {last > 0 && <nav className="treatments-controls" aria-label="Navegação dos tratamentos">
          <button type="button" onClick={() => navigate(-1)} disabled={position === 0} aria-label="Tratamento anterior" aria-controls="treatments-gallery"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m14 6-6 6 6 6" stroke="currentColor" strokeWidth="1.5" /></svg></button>
          <button type="button" onClick={() => navigate(1)} disabled={position >= last} aria-label="Próximo tratamento" aria-controls="treatments-gallery"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m10 6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" /></svg></button>
        </nav>}
        <div className="treatments-footer">
          <a className="treatments-appointment" href={`${professional.whatsapp}?text=${encodeURIComponent('Olá, gostaria de agendar uma avaliação.')}`} target="_blank" rel="noreferrer">Agende sua avaliação</a>
        </div>
      </div>
      {selectedTreatment && <TreatmentModal treatment={selectedTreatment} onClose={() => setSelectedTreatment(null)} />}
    </section>
  )
}
