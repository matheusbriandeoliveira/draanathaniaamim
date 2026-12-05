import { useEffect } from 'react'
import './ScrollFade.css'

export function useScrollFade(root) {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.12) entry.target.classList.add('is-in-view')
        else if (!entry.isIntersecting) entry.target.classList.remove('is-in-view')
      })
    }, { threshold: [0, 0.12] })
    root.current.querySelectorAll('[data-scroll-fade]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [root])
}
