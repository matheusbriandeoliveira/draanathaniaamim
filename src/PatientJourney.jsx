import { useEffect, useRef, useState } from 'react'
import { journeyProgress } from './journeyProgress'
import ScrollWords from './ScrollWords'
import './PatientJourney.css'

const steps = [
  { eyebrow: 'PRIMEIRO CONTATO', title: 'Agendamento', description: 'Entre em contato com nossa equipe e encontre o melhor horário para sua consulta.' },
  { eyebrow: 'CONHECENDO VOCÊ', title: 'Avaliação individualizada', description: 'Conhecemos suas expectativas, avaliamos sua saúde bucal e identificamos suas necessidades.' },
  { eyebrow: 'CUIDADO SOB MEDIDA', title: 'Planejamento personalizado', description: 'Elaboramos um plano de tratamento considerando suas características clínicas, funcionais e estéticas.' },
  { eyebrow: 'CUIDADO CONTÍNUO', title: 'Tratamento e acompanhamento', description: 'Realizamos o tratamento indicado e orientamos os cuidados necessários para sua saúde bucal.' },
]

export default function PatientJourney() {
  const timeline = useRef(null)
  const photo = useRef(null)
  const [photoVisible, setPhotoVisible] = useState(false)
  const [line, setLine] = useState({ top: 26, height: 0, progress: 0, currentStep: -1 })

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.12) setPhotoVisible(true)
      else if (!entry.isIntersecting) setPhotoVisible(false)
    }, { threshold: [0, 0.12] })
    observer.observe(photo.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const element = timeline.current
    const markers = [...element.querySelectorAll('.journey-step-number')]
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = null

    function update() {
      frame = null
      const bounds = element.getBoundingClientRect()
      const centers = markers.map((marker) => {
        const rect = marker.getBoundingClientRect()
        return rect.top + rect.height / 2
      })
      const page = document.scrollingElement || document.documentElement
      const { progress, currentStep, distance } = journeyProgress({
        centers, viewportHeight: window.innerHeight,
        scrollTop: page.scrollTop, scrollHeight: page.scrollHeight,
        reducedMotion: motion.matches,
      })
      setLine({ top: centers[0] - bounds.top, height: distance, progress, currentStep })
    }

    function schedule() {
      if (frame === null) frame = requestAnimationFrame(update)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(element)
    document.addEventListener('scroll', schedule, { passive: true, capture: true })
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)
    schedule()
    return () => {
      observer.disconnect()
      document.removeEventListener('scroll', schedule, true)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
      if (frame !== null) cancelAnimationFrame(frame)
    }
  }, [])

  return <section className="patient-journey" id="jornada-do-paciente" aria-labelledby="journey-title">
    <div className="patient-journey-layout">
      <div className="journey-introduction">
        <h2 id="journey-title"><ScrollWords text="Seu sorriso começa com o" />{' '}<strong><ScrollWords text="primeiro passo." /></strong></h2>
        <p className="journey-description"><ScrollWords text="Da primeira conversa ao acompanhamento do tratamento, cada etapa é conduzida com atenção, cuidado e planejamento." /></p>
        <div ref={photo} className={`journey-photo-reveal${photoVisible ? ' is-visible' : ''}`}>
          <img className="journey-photo" src="/foto-2.png" alt="Dra. Anathania Amim sorrindo e segurando uma máscara de atendimento" width="1129" height="1393" loading="lazy" decoding="async" />
        </div>
      </div>
      <div className="journey-timeline" ref={timeline}>
        <span className="journey-track-line" style={{ top: line.top, height: line.height }} aria-hidden="true">
          <span className="journey-track-fill" style={{ height: `${line.progress * 100}%` }} />
        </span>
        <ol className="journey-step-list" role="list" aria-label="Etapas da jornada do paciente">
        {steps.map((step, index) => <li className="journey-step" key={step.title} aria-current={index === line.currentStep ? 'step' : undefined}>
          <span className={`journey-step-number${index <= line.currentStep ? ' is-active' : ''}`} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div className="journey-step-copy">
            <p className="journey-step-eyebrow"><ScrollWords text={step.eyebrow} /></p>
            <h3><ScrollWords text={step.title} /></h3>
            <p className="journey-step-description"><ScrollWords text={step.description} /></p>
          </div>
        </li>)}
        </ol>
      </div>
    </div>
  </section>
}
