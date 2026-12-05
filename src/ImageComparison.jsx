import { useRef, useState } from 'react'
import { Chevron } from './EditorialCarousel'
import { professional } from './siteConfig'

function ClinicalPhoto({ src, alt, placeholder, stage }) {
  return <div className={`clinical-photo clinical-photo-${stage}`}>
    {placeholder ? <div className="clinical-placeholder"><span>Prévia de layout</span><small>Fotografia clínica pendente</small></div> : <img src={src} alt={alt} loading="lazy" decoding="async" />}
    <span className="clinical-identification">{professional.name} | {professional.registration}</span>
  </div>
}

export default function ImageComparison({ item }) {
  const [position, setPosition] = useState(50)
  const surface = useRef(null)
  const gesture = useRef(null)

  function move(clientX) {
    const bounds = surface.current.getBoundingClientRect()
    setPosition(Math.min(100, Math.max(0, ((clientX - bounds.left) / bounds.width) * 100)))
  }

  return <article className="clinical-case">
    <div className="clinical-comparison" ref={surface} style={{ '--comparison-position': `${position}%` }}
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return
        gesture.current = { x: event.clientX, y: event.clientY, dragging: event.pointerType === 'mouse' }
        if (event.pointerType === 'mouse') {
          event.currentTarget.setPointerCapture(event.pointerId)
          event.currentTarget.querySelector('input').focus({ preventScroll: true })
          move(event.clientX)
        }
      }}
      onPointerMove={(event) => {
        if (event.pointerType === 'mouse') { move(event.clientX); return }
        const start = gesture.current
        if (!start) return
        if (!start.dragging && Math.abs(event.clientX - start.x) > 8 && Math.abs(event.clientX - start.x) > Math.abs(event.clientY - start.y)) {
          start.dragging = true
          event.currentTarget.setPointerCapture(event.pointerId)
        }
        if (start.dragging) move(event.clientX)
      }}
      onPointerUp={() => { gesture.current = null }}
      onPointerCancel={() => { gesture.current = null }}>
      <ClinicalPhoto src={item.after} alt={item.afterAlt} placeholder={item.placeholder} stage="after" />
      <div className="clinical-before"><ClinicalPhoto src={item.before} alt={item.beforeAlt} placeholder={item.placeholder} stage="before" /></div>
      <span className="clinical-label clinical-label-before">Diagnóstico</span>
      <span className="clinical-label clinical-label-after">Conclusão</span>
      <span className="clinical-divider" aria-hidden="true"><span className="clinical-handle"><Chevron previous /><Chevron /></span></span>
      <input className="clinical-range" type="range" min="0" max="100" step="1" value={Math.round(position)} onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Comparar diagnóstico e conclusão: ${item.title}. Use as setas do teclado para ajustar.`} aria-valuetext={`${Math.round(position)}% diagnóstico, ${100 - Math.round(position)}% conclusão`} />
    </div>
    {!item.hideTitle && <h3>{item.title}</h3>}
  </article>
}
