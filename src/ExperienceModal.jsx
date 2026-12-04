import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

export default function ExperienceModal({ item, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const panel = dialog.current
    const opener = document.activeElement
    const overflow = document.body.style.overflow
    const padding = document.body.style.paddingRight
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    if (scrollbar > 0) document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbar}px`
    document.body.style.overflow = 'hidden'
    panel.showModal()
    return () => {
      panel.querySelector('video')?.pause()
      panel.close()
      document.body.style.overflow = overflow
      document.body.style.paddingRight = padding
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  return createPortal(<dialog className="experience-modal" ref={dialog} aria-labelledby="experience-modal-title" onClose={() => { if (!dialog.current.open) onClose() }} onClick={(event) => {
    if (event.target !== event.currentTarget) return
    const bounds = event.currentTarget.getBoundingClientRect()
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.current.close()
  }}>
    <header><h2 id="experience-modal-title">{item.title}</h2><button type="button" autoFocus onClick={() => dialog.current.close()} aria-label="Fechar experiência"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" stroke="currentColor" strokeWidth="1.5" /></svg></button></header>
    {item.placeholder ? <div className="experience-modal-placeholder"><p>Prévia de desenvolvimento</p><span>O material aprovado será exibido aqui.<br />Nenhum relato ou vídeo de paciente está sendo apresentado.</span></div>
      : item.type === 'video' ? <video controls playsInline preload="none" poster={item.cover} src={item.src} aria-label={item.alt}>
        {item.captions && <track kind="captions" src={item.captions} srcLang="pt-BR" label="Português" default />}
        Seu navegador não oferece suporte a este vídeo.
      </video> : <img src={item.src} alt={item.alt} />}
  </dialog>, document.body)
}
