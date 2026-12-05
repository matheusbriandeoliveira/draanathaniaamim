import { useEffect, useRef, useState } from 'react'
import './ScrollReveal.css'

export default function ScrollReveal({ children, delay = 0 }) {
  const root = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.12) setVisible(true)
      else if (!entry.isIntersecting) setVisible(false)
    }, { threshold: [0, 0.12] })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])
  return <div ref={root} className={`scroll-reveal${visible ? ' is-visible' : ''}`} style={{ '--reveal-delay': `${delay}ms` }}>
    <div className="scroll-reveal-content">{children}</div>
  </div>
}
