import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './Header.css'
import { professional } from './siteConfig'

const appointmentUrl = professional.appointment
const links = [
  ['Início', '#inicio'],
  ['Sobre mim', '#sobre-mim'],
  ['Tratamentos', '#tratamentos'],
  ['Casos clínicos', '#casos-clinicos'],
  ['Experiências', '#experiencias'],
  ['Jornada do paciente', '#jornada-do-paciente'],
  ['Perguntas frequentes', '#duvidas'],
  ['Localização', '#localizacao'],
]

function MenuIcon() {
  return <><span /><span /><span /></>
}

export default function Header({ home = true }) {
  const dialog = useRef(null)
  const trigger = useRef(null)
  const motion = useRef(null)
  const [open, setOpen] = useState(false)
  const [modalActive, setModalActive] = useState(false)

  useEffect(() => {
    if (!modalActive) return
    const previousOverflow = document.body.style.overflow
    const previousRootOverflow = document.documentElement.style.overflow
    const previousPadding = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbarWidth}px`
    }
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
      document.documentElement.style.overflow = previousRootOverflow
      document.body.style.paddingRight = previousPadding
    }
  }, [modalActive])

  useEffect(() => () => {
    motion.current?.cancel()
  }, [])

  async function slideMenu(show) {
    const panel = dialog.current
    const from = show ? 'translate3d(100%, 0, 0)' : getComputedStyle(panel).transform
    motion.current?.cancel()
    const animation = panel.animate([
      { transform: from },
      { transform: show ? 'translate3d(0, 0, 0)' : 'translate3d(100%, 0, 0)' },
    ], {
      duration: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 600,
      easing: 'cubic-bezier(0.45, 0, 0.2, 1)',
      fill: 'both',
    })
    motion.current = animation
    if (show) {
      animation.pause()
      animation.currentTime = 0
      panel.showModal()
      animation.play()
    }
    try {
      await animation.finished
      if (motion.current !== animation) return
      if (show) {
        panel.querySelector('button')?.focus({ preventScroll: true })
      }
      if (!show) {
        dialog.current?.close()
        setModalActive(false)
        trigger.current?.focus({ preventScroll: true })
        animation.cancel()
        motion.current = null
      }
    } catch {
      // A new request or unmount interrupts the current animation safely.
    }
  }

  function showMenu() {
    if (dialog.current.open) return
    slideMenu(true)
    setModalActive(true)
    setOpen(true)
  }

  function closeMenu() {
    setOpen(false)
    slideMenu(false)
  }

  return (
    <>
    <header className="editorial-header">
      <a className="editorial-brand" href={home ? '#inicio' : '/#inicio'} aria-label="Dra. Anathania Amim - início">
        <img src="/logotipo.png" alt="Dra. Anathania Amim — Cirurgia Dentista" />
      </a>
      <div className="editorial-actions">
        <a className="editorial-appointment" href={appointmentUrl} target="_blank" rel="noreferrer">
          Agende uma consulta
        </a>
        <button ref={trigger} className={`editorial-toggle${open ? ' is-open' : ''}`} type="button"
          aria-label="Abrir menu" aria-expanded={open} aria-controls="editorial-menu" onClick={showMenu}>
          <MenuIcon />
        </button>
      </div>
    </header>
      {createPortal(<dialog ref={dialog} id="editorial-menu" autoFocus tabIndex={-1} className={`editorial-dialog${open ? ' is-open' : ''}`}
        aria-label="Menu de navegação" onCancel={(event) => { event.preventDefault(); closeMenu() }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return
          const bounds = event.currentTarget.getBoundingClientRect()
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeMenu()
        }}>
          <button className={`editorial-toggle editorial-close${open ? ' is-open' : ''}`} type="button"
            aria-label="Fechar menu" onClick={closeMenu}><MenuIcon /></button>
          <nav className="editorial-navigation" aria-label="Navegação principal">
            {links.map(([label, href]) => <a key={href} href={home ? href : `/${href}`} onClick={closeMenu}>{label}</a>)}
          </nav>
          <a className="editorial-appointment editorial-drawer-appointment" href={appointmentUrl}
            target="_blank" rel="noreferrer" onClick={closeMenu}>
            <span>Agende uma consulta</span>
          </a>
      </dialog>, document.body)}
    </>
  )
}
