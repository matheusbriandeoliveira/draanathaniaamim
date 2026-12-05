import { useRef, useState } from 'react'
import { faqItems } from './faqContent'
import ScrollWords from './ScrollWords'
import { useScrollFade } from './useScrollFade'
import './FaqSection.css'
import { professional } from './siteConfig'

export default function FaqSection() {
  const [opened, setOpened] = useState(faqItems[0]?.id ?? null)
  const accordion = useRef(null)
  const section = useRef(null)
  useScrollFade(section)

  function navigateQuestions(event) {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    const buttons = [...accordion.current.querySelectorAll('.faq-question')]
    const current = buttons.indexOf(event.target)
    if (current < 0) return
    event.preventDefault()
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (current + (event.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length
    buttons[next].focus()
  }

  return <section ref={section} className="faq-section" id="duvidas" aria-labelledby="faq-title">
    <div className="faq-layout">
      <header className="faq-introduction">
        <h2 id="faq-title"><ScrollWords text="Vamos esclarecer" />{' '}<strong><ScrollWords text="suas dúvidas?" /></strong></h2>
        <p><ScrollWords text="Reuni algumas das principais dúvidas para que você possa conhecer melhor os tratamentos e se sentir mais seguro ao dar o primeiro passo." /></p>
      </header>
      <div className="faq-accordion" ref={accordion} onKeyDown={navigateQuestions}>
        {faqItems.map((item, index) => {
          const open = opened === item.id
          const questionId = `faq-question-${item.id}`
          const answerId = `faq-answer-${item.id}`
          return <div data-scroll-fade className="faq-reveal-item" key={item.id}>
          <article className={`faq-item${open ? ' is-open' : ''}`}>
            <h3>
              <button className="faq-question" id={questionId} type="button" aria-expanded={open} aria-controls={answerId} onClick={() => setOpened(open ? null : item.id)}>
                <span className="faq-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span className="faq-question-text">{item.question}</span>
                <span className="faq-toggle-icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="faq-answer" id={answerId} role="region" aria-labelledby={questionId} aria-hidden={!open} inert={!open}>
              <div className="faq-answer-inner"><p>{item.answer}</p></div>
            </div>
          </article>
          </div>
        })}
      </div>
      <div className="faq-contact" data-scroll-fade>
        <h3>Ainda tem alguma dúvida?</h3>
        <p>Minha equipe está à disposição para ajudar você.</p>
        <a className="faq-contact-button" href={professional.whatsapp} target="_blank" rel="noreferrer">
          <img src="/whatsapp.png" alt="" width="22" height="22" loading="lazy" />
          <span>Fale com nossa equipe</span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" strokeWidth="1.5" /></svg>
        </a>
      </div>
    </div>
  </section>
}
