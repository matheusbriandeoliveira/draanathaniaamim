import { useEffect, useRef } from 'react'
import './TreatmentMarquee.css'

const treatments = [
  ['Facetas de Resina Composta', '#facetas-resina-composta'],
  ['Lentes Híbridas', '#lentes-hibridas'],
  ['Facetas de Porcelana', '#facetas-porcelana'],
  ['Clareamento Dental', '#clareamento-dental'],
  ['Implantes Dentários', '#implantes-dentarios'],
  ['Harmonização Orofacial', '#harmonizacao-orofacial'],
]

export default function TreatmentMarquee() {
  const root = useRef(null)
  const track = useRef(null)
  const group = useRef(null)

  useEffect(() => {
    const region = root.current
    const belt = track.current
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = group.current.getBoundingClientRect().width
    let position = 0
    let speed = 0
    let previous = 0
    let frame = 0
    let hovered = false
    let focused = false
    let visible = true

    function tick(now) {
      frame = 0
      const dt = previous ? Math.min((now - previous) / 1000, 0.05) : 0
      previous = now
      const target = hovered || focused ? 0 : 30
      speed += (target - speed) * (1 - Math.exp(-dt * 7))
      if (Math.abs(speed - target) < 0.05) speed = target
      if (width && !focused) position = (position + speed * dt) % width
      belt.style.transform = `translate3d(${-position}px, 0, 0)`
      if (!media.matches && !document.hidden && visible && (!focused && (speed || target))) frame = requestAnimationFrame(tick)
      else previous = 0
    }
    function wake() {
      if (!frame && !media.matches && !document.hidden && visible) frame = requestAnimationFrame(tick)
    }
    const enter = () => { hovered = true; wake() }
    const leave = () => { hovered = false; wake() }
    const focus = (event) => {
      if (!event.target.matches(':focus-visible')) return
      focused = true; position = 0; wake()
    }
    const blur = (event) => {
      if (region.contains(event.relatedTarget)) return
      focused = false
      region.scrollLeft = 0
      wake()
    }
    function refresh() {
      cancelAnimationFrame(frame); frame = 0; previous = 0
      if (media.matches) {
        position = 0; speed = 0; belt.style.transform = 'none'
      } else wake()
    }
    const resize = new ResizeObserver(() => {
      width = group.current.getBoundingClientRect().width
      if (width) position %= width
      wake()
    })
    resize.observe(group.current)
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    intersection.observe(region)
    region.addEventListener('pointerenter', enter)
    region.addEventListener('pointerleave', leave)
    region.addEventListener('focusin', focus)
    region.addEventListener('focusout', blur)
    document.addEventListener('visibilitychange', refresh)
    media.addEventListener('change', refresh)
    wake()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect(); intersection.disconnect()
      region.removeEventListener('pointerenter', enter)
      region.removeEventListener('pointerleave', leave)
      region.removeEventListener('focusin', focus)
      region.removeEventListener('focusout', blur)
      document.removeEventListener('visibilitychange', refresh)
      media.removeEventListener('change', refresh)
    }
  }, [])

  return (
    <nav ref={root} className="treatment-marquee" aria-label="Explore os tratamentos">
      <div ref={track} className="treatment-marquee-track">
        {[0, 1, 2].map((copy) => (
          <div key={copy} ref={copy === 0 ? group : undefined} className="treatment-marquee-group" aria-hidden={copy > 0 ? true : undefined}>
            {treatments.map(([label, href]) => (
              <div className="treatment-marquee-item" key={href}>
                <a href={href} draggable={false} tabIndex={copy > 0 ? -1 : undefined}>{label}</a>
                <span className="treatment-marquee-star" aria-hidden="true">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </nav>
  )
}
