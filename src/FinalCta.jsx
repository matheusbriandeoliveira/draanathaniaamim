import { useEffect, useRef, useState } from 'react'
import ScrollWords from './ScrollWords'
import { useScrollFade } from './useScrollFade'
import './FinalCta.css'
import { professional } from './siteConfig'

export default function FinalCta() {
  const copy = useRef(null)
  const section = useRef(null)
  useScrollFade(section)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = section.current
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    function update() {
      frame = 0
      const viewport = document.documentElement.clientHeight
      const top = element.getBoundingClientRect().top
      const progress = media.matches ? 1 : Math.max(0, Math.min(1, (viewport - top) / (viewport * 0.75)))
      element.style.setProperty('--cta-expansion', String(progress))
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const resize = new ResizeObserver(schedule)
    resize.observe(element)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    media.addEventListener('change', schedule)
    update()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      media.removeEventListener('change', schedule)
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.12) setVisible(true)
      else if (!entry.isIntersecting) setVisible(false)
    }, { threshold: [0, 0.12] })
    observer.observe(copy.current)
    return () => observer.disconnect()
  }, [])

  return <section ref={section} className="final-cta-section" aria-labelledby="final-cta-title">
    <div className="final-cta-panel" data-scroll-fade="still">
      <div className="final-cta-visual" aria-hidden="true">
        <picture>
          <source media="(max-width: 760px)" srcSet="/mobile-3.png" />
          <img src="/foto-3.png" alt="" loading="lazy" decoding="async" />
        </picture>
      </div>
      <div ref={copy} className={`final-cta-copy${visible ? ' is-visible' : ''}`}>
        <h2 id="final-cta-title"><ScrollWords text="Sorrir com confiança começa com uma" />{' '}<strong><ScrollWords text="escolha." /></strong></h2>
        <p className="final-cta-description">O primeiro passo começa com você. O cuidado, construímos juntos.</p>
        <a className="final-cta-button" href={professional.whatsapp} target="_blank" rel="noreferrer">
          <img src="/whatsapp.png" alt="" width="26" height="26" loading="lazy" />
          <span>Agende sua consulta</span>
        </a>
      </div>
    </div>
  </section>
}
