import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

export default function NativeModal({ children, onClose, labelledBy, className = '' }) {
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
      panel.close()
      document.body.style.overflow = overflow
      document.body.style.paddingRight = padding
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])
  return createPortal(<dialog ref={dialog} className={className} aria-labelledby={labelledBy} onClose={(event) => { if (!event.currentTarget.open) onClose() }} onClick={(event) => {
    if (event.target !== event.currentTarget) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.current.close()
  }}>
    <button className="global-modal-close" type="button" autoFocus aria-label="Fechar convite" onClick={() => dialog.current.close()}>×</button>
    {children(() => dialog.current.close())}
  </dialog>, document.body)
}
