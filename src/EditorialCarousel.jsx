import { useEffect, useId, useRef, useState } from 'react'

export function Chevron({ previous = false }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={previous ? 'm14 6-6 6 6 6' : 'm10 6 6 6-6 6'} stroke="currentColor" strokeWidth="1.5" /></svg>
}

export default function EditorialCarousel({ label, columns, children }) {
  const track = useRef(null)
  const id = useId()
  const [current, setCurrent] = useState(0)
  const [last, setLast] = useState(0)

  useEffect(() => {
    const element = track.current
    function update() {
      if (!element.firstElementChild) return
      const step = element.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(element).gap)
      setCurrent(Math.round(element.scrollLeft / step))
      setLast(Math.max(0, Math.round((element.scrollWidth - element.clientWidth) / step)))
    }
    const observer = new ResizeObserver(update)
    observer.observe(element)
    element.addEventListener('scroll', update, { passive: true })
    update()
    return () => { observer.disconnect(); element.removeEventListener('scroll', update) }
  }, [children])

  function goTo(index) {
    const element = track.current
    const step = element.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(element).gap)
    element.scrollTo({ left: Math.max(0, Math.min(last, index)) * step, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return (
    <div className="editorial-carousel" style={{ '--gallery-columns': columns }}>
      <div className="editorial-gallery" ref={track} id={id} role="region" aria-label={label} aria-roledescription="carrossel">
        {children}
      </div>
      {last > 0 && <div className="editorial-gallery-controls">
        <button className="editorial-gallery-arrow" type="button" disabled={current === 0} onClick={() => goTo(current - 1)} aria-label={`Anterior: ${label}`} aria-controls={id}><Chevron previous /></button>
        <div className="editorial-gallery-dots" aria-label="Posições do carrossel">
          {Array.from({ length: last + 1 }, (_, index) => <button key={index} type="button" onClick={() => goTo(index)} aria-label={`Ir para a posição ${index + 1}`} aria-current={index === current ? 'true' : undefined} aria-controls={id} />)}
        </div>
        <button className="editorial-gallery-arrow" type="button" disabled={current >= last} onClick={() => goTo(current + 1)} aria-label={`Próximo: ${label}`} aria-controls={id}><Chevron /></button>
      </div>}
    </div>
  )
}
