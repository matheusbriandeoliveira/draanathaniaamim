import { useEffect, useRef } from 'react'

// Semi-implicit integration of F = -kx - cv, with fixed physics substeps.
// Targets can change mid-flight without resetting the spring's velocity.
export function usePhysicalMotion() {
  const root = useRef(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const elements = root.current.querySelectorAll('[data-spring]')
    const cleanups = []
    let frame = 0
    let previous = 0
    const bodies = Array.from(elements, (element) => {
      const floating = element.dataset.spring === 'float'
      const body = {
        element, floating, hovered: false, focused: false, pressed: false,
        y: 0, vy: 0, open: 0, vo: 0,
        scale: 1, vs: 0, light: 0, vl: 0, floatTarget: -6,
      }
      const listen = (event, handler) => {
        element.addEventListener(event, handler)
        cleanups.push(() => element.removeEventListener(event, handler))
      }
      listen('pointerenter', () => { body.hovered = true; wake() })
      listen('pointerleave', () => {
        body.hovered = false
        body.pressed = false
        element.style.removeProperty('--light-x')
        element.style.removeProperty('--light-y')
        wake()
      })
      listen('pointerdown', () => { body.pressed = true; wake() })
      listen('click', wake)
      listen('focus', () => { body.focused = true; wake() })
      listen('blur', () => { body.focused = false; body.pressed = false; wake() })
      listen('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { body.pressed = true; wake() }
      })
      return body
    })

    function integrate(body, key, velocity, target, dt, stiffness, damping) {
      const acceleration = (-stiffness * (body[key] - target) - damping * body[velocity]) / 1
      body[velocity] += acceleration * dt
      body[key] += body[velocity] * dt
    }

    function tick(now) {
      frame = 0
      const elapsed = previous ? Math.min((now - previous) / 1000, 0.05) : 1 / 60
      previous = now
      const steps = Math.ceil(elapsed / (1 / 240))
      const dt = elapsed / steps
      let moving = false
      for (const body of bodies) {
        const active = body.hovered || body.focused
        const yTarget = body.floating && !active && !body.pressed ? body.floatTarget : active ? -2 : 0
        const scaleTarget = body.pressed ? 0.985 : active ? 1.012 : 1
        const openTarget = body.element.getAttribute('aria-expanded') === 'true' ? 1 : 0
        if (media.matches) {
          body.y = 0; body.vy = 0; body.scale = 1; body.vs = 0
          body.open = openTarget; body.vo = 0
          body.light = active ? 1 : 0; body.vl = 0
        } else {
          for (let i = 0; i < steps; i++) {
            integrate(body, 'y', 'vy', yTarget, dt, body.floating && !active ? 18 : 180, body.floating && !active ? 5 : 27)
            integrate(body, 'scale', 'vs', scaleTarget, dt, 200, 29)
            integrate(body, 'open', 'vo', openTarget, dt, 320, 27)
            integrate(body, 'light', 'vl', active ? 1 : 0, dt, 85, 20)
          }
          const settled = Math.abs(body.y - yTarget) < 0.03 && Math.abs(body.vy) < 0.03
          if (body.floating && !active && !body.pressed && settled) body.floatTarget = body.floatTarget === -6 ? 0 : -6
          moving ||= !settled || Math.abs(body.scale - scaleTarget) > 0.0001 || Math.abs(body.vs) > 0.0001 || Math.abs(body.open - openTarget) > 0.0001 || Math.abs(body.vo) > 0.0001 || body.floating
          moving ||= Math.abs(body.light - (active ? 1 : 0)) > 0.0001 || Math.abs(body.vl) > 0.0001
        }
        body.element.style.setProperty('--spring-y', `${body.y}px`)
        body.element.style.setProperty('--spring-scale', body.scale)
        body.element.style.setProperty('--spring-light', body.light)
        body.element.style.setProperty('--menu-offset', `${body.open * 6.5}px`)
        body.element.style.setProperty('--menu-angle', `${body.open * 45}deg`)
        body.element.style.setProperty('--menu-opacity', 1 - body.open)
      }
      if (moving && !document.hidden) frame = requestAnimationFrame(tick)
      else previous = 0
    }

    function wake() {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const release = () => { bodies.forEach((body) => { body.pressed = false }); wake() }
    const visibility = () => {
      cancelAnimationFrame(frame); frame = 0; previous = 0
      if (!document.hidden) wake()
    }
    window.addEventListener('pointerup', release)
    window.addEventListener('pointercancel', release)
    window.addEventListener('keyup', release)
    window.addEventListener('blur', release)
    media.addEventListener('change', wake)
    document.addEventListener('visibilitychange', visibility)
    wake()
    return () => {
      cancelAnimationFrame(frame)
      cleanups.forEach((cleanup) => cleanup())
      window.removeEventListener('pointerup', release)
      window.removeEventListener('pointercancel', release)
      window.removeEventListener('keyup', release)
      window.removeEventListener('blur', release)
      media.removeEventListener('change', wake)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])
  return root
}
