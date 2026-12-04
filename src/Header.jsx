import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './Header.css'

const appointmentUrl = 'https://wa.me/5514997656912?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta.'
const links = [
  ['Tratamentos', '#tratamentos'],
  ['Sobre mim', '#sobre-mim'],
  ['Localização', '#localizacao'],
  ['Dúvidas', '#duvidas'],
]

function MenuIcon() {
  return <><span /><span /><span /></>
}

export default function Header() {
  const dialog = useRef(null)
  const trigger = useRef(null)
  const closeTimer = useRef(null)
  const openingFrame = useRef(null)
  const [open, setOpen] = useState(false)
  const [modalActive, setModalActive] = useState(false)

  useEffect(() => {
    if (!modalActive) return
    const previousOverflow = document.body.style.overflow
    const previousPadding = document.body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbarWidth}px`
    }
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPadding
    }
  }, [modalActive])

  useEffect(() => () => {
    clearTimeout(closeTimer.current)
    cancelAnimationFrame(openingFrame.current)
  }, [])

  function showMenu() {
    if (dialog.current.open) return
    clearTimeout(closeTimer.current)
    dialog.current.showModal()
    setModalActive(true)
    openingFrame.current = requestAnimationFrame(() => {
      openingFrame.current = requestAnimationFrame(() => setOpen(true))
    })
  }

  function closeMenu() {
    cancelAnimationFrame(openingFrame.current)
    setOpen(false)
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => {
      dialog.current?.close()
      setModalActive(false)
      trigger.current?.focus({ preventScroll: true })
    }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 420)
  }

  return (
    <>
    <header className="editorial-header">
      <a className="editorial-brand" href="#" aria-label="Dra. Anathania Amim - início">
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
      {createPortal(<dialog ref={dialog} id="editorial-menu" className={`editorial-dialog${open ? ' is-open' : ''}`}
        aria-label="Menu de navegação" onCancel={(event) => { event.preventDefault(); closeMenu() }}
        onClick={(event) => { if (event.target === event.currentTarget) closeMenu() }}>
        <div className="editorial-drawer">
          <button className={`editorial-toggle editorial-close${open ? ' is-open' : ''}`} type="button"
            aria-label="Fechar menu" onClick={closeMenu} autoFocus><MenuIcon /></button>
          <nav className="editorial-navigation" aria-label="Navegação principal">
            {links.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          </nav>
          <a className="editorial-appointment editorial-drawer-appointment" href={appointmentUrl}
            target="_blank" rel="noreferrer" onClick={closeMenu}>Agende uma consulta</a>
        </div>
      </dialog>, document.body)}
    </>
  )
}
