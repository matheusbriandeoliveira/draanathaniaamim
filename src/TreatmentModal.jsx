import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './TreatmentModal.css'
import { professional } from './siteConfig'

const details = {
  'lentes-hibridas': [
    'Uma proposta de reabilitação estética para personalizar a aparência do sorriso, considerando formato, proporções e tonalidade dos dentes.',
    'Na avaliação, a dentista explica a técnica e os materiais utilizados no seu caso, verifica a saúde dos dentes e da gengiva e planeja as mudanças de acordo com suas necessidades. O preparo e as etapas dependem desse planejamento.',
    'O acompanhamento periódico e os cuidados de higiene fazem parte da manutenção do tratamento.',
  ],
  'facetas-de-porcelana': [
    'São lâminas finas de cerâmica feitas sob medida e fixadas à superfície frontal dos dentes para modificar sua aparência.',
    'Podem ser consideradas para alterações de cor, formato, proporção e pequenos espaços. O planejamento inclui a avaliação da mordida e da estrutura dental; em alguns casos, é necessário preparar os dentes antes da colocação.',
    'A indicação é individual. Higiene diária e consultas de acompanhamento ajudam a cuidar das facetas e dos dentes naturais.',
  ],
  'clareamento-dental': [
    'É um tratamento que utiliza agentes clareadores para reduzir o escurecimento dos dentes naturais, com orientação da dentista.',
    'Pode ser realizado no consultório, com moldeiras em casa sob supervisão profissional ou por uma combinação de técnicas, conforme a avaliação. A tonalidade alcançada e o tempo de tratamento variam de pessoa para pessoa.',
    'Pode ocorrer sensibilidade temporária. Restaurações, facetas e coroas não clareiam da mesma forma que os dentes naturais, por isso precisam ser consideradas no planejamento.',
  ],
  'implantes-dentarios': [
    'Os implantes são estruturas instaladas no osso para servir de suporte a próteses que substituem um ou mais dentes ausentes.',
    'O tratamento começa com avaliação clínica e exames para analisar a saúde bucal e as condições ósseas. O planejamento define a instalação do implante, o período de cicatrização e a colocação da prótese; alguns casos exigem etapas adicionais.',
    'O tempo e a indicação dependem de cada caso. Higiene adequada e acompanhamento profissional são essenciais após o tratamento.',
  ],
  'harmonizacao-orofacial': [
    'Reúne procedimentos voltados ao equilíbrio estético e funcional da região orofacial, com planejamento individualizado.',
    'A avaliação considera suas características, proporções e objetivos para definir quais cuidados podem ser indicados. As técnicas, as etapas e a necessidade de manutenção variam conforme o procedimento escolhido.',
    'Durante a consulta, você recebe orientações sobre os resultados possíveis, os riscos e os cuidados antes e depois do procedimento.',
  ],
}

export default function TreatmentModal({ treatment, onClose }) {
  const dialog = useRef(null)
  const [name, slug, image] = treatment

  useEffect(() => {
    const panel = dialog.current
    const opener = document.activeElement
    const previousOverflow = document.body.style.overflow
    const previousPadding = document.body.style.paddingRight
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    if (scrollbar > 0) document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbar}px`
    document.body.style.overflow = 'hidden'
    panel.showModal()
    return () => {
      panel.close()
      document.body.style.overflow = previousOverflow
      document.body.style.paddingRight = previousPadding
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  return createPortal(
    <dialog ref={dialog} className="treatment-modal" aria-labelledby="treatment-modal-title" aria-describedby="treatment-modal-intro"
      onClose={() => { if (!dialog.current.open) onClose() }} onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.current.close()
      }}>
      <button className="treatment-modal-close" type="button" aria-label="Fechar detalhes do tratamento" autoFocus onClick={() => dialog.current.close()}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" stroke="currentColor" strokeWidth="1.5" /></svg>
      </button>
      <div className="treatment-modal-layout">
        <img className="treatment-modal-photo" src={`/tratamentos/${image}`} alt="" />
        <div className="treatment-modal-copy">
          <p className="treatment-modal-eyebrow">Cuidado pensado para você</p>
          <h2 id="treatment-modal-title">{name}</h2>
          {details[slug].map((paragraph, index) => <p key={paragraph} id={index === 0 ? 'treatment-modal-intro' : undefined}>{paragraph}</p>)}
          <a className="treatment-modal-appointment" target="_blank" rel="noreferrer"
            href={`${professional.whatsapp}?text=${encodeURIComponent(`Olá, gostaria de agendar uma avaliação para saber mais sobre ${name}.`)}`}>Agende sua avaliação</a>
        </div>
      </div>
    </dialog>, document.body,
  )
}
