import { useEffect, useRef, useState } from 'react'
import ScrollWords from './ScrollWords'
import EditorialCarousel from './EditorialCarousel'
import ImageComparison from './ImageComparison'
import ExperienceModal from './ExperienceModal'
import { approvedContent, clinicalCases, experiences, casePreviews, experiencePreviews } from './clinicalContent'
import './ClinicalExperiences.css'

const cases = [...approvedContent(clinicalCases, 'case'), ...casePreviews].slice(0, 3)
const stories = [...approvedContent(experiences, 'experience'), ...experiencePreviews]

function EditorialBlock({ type, eyebrow, title, emphasis, description, children }) {
  const root = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 })
    observer.observe(root.current)
    return () => observer.disconnect()
  }, [])
  return <section ref={root} id={type === 'cases' ? 'casos-clinicos' : 'experiencias'} className={`clinical-editorial clinical-editorial-${type}${visible ? ' is-visible' : ''}`} aria-labelledby={`${type}-title`}>
    <div className="clinical-editorial-container">
      <header className="clinical-editorial-heading">
        {eyebrow && <p className="clinical-eyebrow"><span aria-hidden="true" />{eyebrow}</p>}
        <h2 id={`${type}-title`}><ScrollWords text={title} />{' '}<strong><ScrollWords text={emphasis} /></strong><span aria-hidden="true">.</span></h2>
        {description && <p className="clinical-intro">{description}</p>}
      </header>
      <div className="clinical-editorial-content">{children}</div>
    </div>
  </section>
}

function ExperienceCard({ item, onOpen }) {
  return <button className={`experience-card${item.placeholder ? ' is-placeholder' : ''}`} type="button" onClick={() => onOpen(item)} aria-label={`${item.type === 'video' ? 'Abrir vídeo' : 'Ver imagem'}: ${item.title}`} aria-haspopup="dialog">
    {item.placeholder ? <span className="experience-placeholder"><span>{item.type === 'video' ? 'Vídeo' : 'Imagem'}</span><small>Material aprovado pendente</small></span>
      : <img src={item.type === 'video' ? item.cover : item.src} alt={item.alt} loading="lazy" decoding="async" />}
    {item.type === 'video' && <span className="experience-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m9 6 9 6-9 6z" fill="currentColor" /></svg></span>}
    <span className="experience-title">{item.title}</span>
  </button>
}

export default function ClinicalExperiences() {
  const [selected, setSelected] = useState(null)
  return <>
    {cases.length > 0 && <EditorialBlock type="cases" title="Cada sorriso conta" emphasis="uma história" description="Planejamento individualizado e cuidado em cada etapa para respeitar as características, as necessidades e a história de cada sorriso.">
      <div className="clinical-cases-grid">{cases.map((item) => <ImageComparison key={item.id} item={item} />)}</div>
    </EditorialBlock>}
    {stories.length > 0 && <EditorialBlock type="experiences" title="Muito além de" emphasis="um sorriso">
      <EditorialCarousel label="Experiências" columns={5}>{stories.map((item) => <ExperienceCard key={item.id} item={item} onOpen={setSelected} />)}</EditorialCarousel>
    </EditorialBlock>}
    {selected && <ExperienceModal item={selected} onClose={() => setSelected(null)} />}
  </>
}
