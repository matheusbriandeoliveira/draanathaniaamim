import { Fragment, useEffect, useRef, useState } from 'react'
import './ScrollWords.css'

export default function ScrollWords({ text }) {
  const root = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.15) setVisible(true)
      else if (!entry.isIntersecting) setVisible(false)
    }, { threshold: [0, 0.15] })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={root} className={`scroll-words${visible ? ' is-visible' : ''}`}>
      {text.split(' ').map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? ' ' : null}
          <i className="scroll-word-mask"><i className="scroll-word-content" style={{ '--word-order': index }}>{word}</i></i>
        </Fragment>
      ))}
    </span>
  )
}
