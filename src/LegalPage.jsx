import Header from './Header'
import { CookiePreferences } from './CookieControls'
import { legalConfig, professional, routeMeta } from './siteConfig'
import { legalDocuments } from './legalContent'
import { approvedContent, experiences, clinicalCases } from './clinicalContent'
import { ExperienceCard } from './ClinicalExperiences'
import ImageComparison from './ImageComparison'

export default function LegalPage({ path }) {
  const meta = routeMeta[path]
  const preferences = path === '/preferencias-de-cookies'
  const media = path === '/blog-e-midia'
  const cases = path === '/casos-clinicos'
  const legal = Boolean(legalDocuments[path])
  const showDraft = import.meta.env.DEV || legalConfig.approved
  const mediaItems = approvedContent(experiences, 'experience').filter((item) => item.id === 'paciente-3')
  const casesItems = approvedContent(clinicalCases, 'case')
  return <>
    <div className="inner-page-header"><Header home={false} /></div>
    <main className="legal-page" id="inicio">
      <a className="legal-back" href="/">Voltar ao início</a>
      <h1>{meta?.title || 'Página não encontrada'}</h1>
      {(legal || preferences) && <p className="legal-updated">Última atualização: <time dateTime={legalConfig.updatedAt}>{new Date(`${legalConfig.updatedAt}T12:00:00`).toLocaleDateString('pt-BR')}</time></p>}
      {legal && showDraft && legalDocuments[path].map(([heading, paragraph]) => <section key={heading}><h2>{heading}</h2><p>{paragraph}</p></section>)}
      {legal && <p><a href="/preferencias-de-cookies">Gerenciar preferências de cookies</a> · <a href={professional.whatsapp} target="_blank" rel="noreferrer">Contato sobre privacidade</a></p>}
      {preferences && <CookiePreferences />}
      {media && <><p>Uma seleção de conteúdos de mídia da Dra. Anathania Amim.</p><div className="media-page-grid">{mediaItems.map((item) => <ExperienceCard key={item.id} item={item} />)}</div></>}
      {cases && (casesItems.length ? <div className="clinical-cases-grid">{casesItems.map((item) => <ImageComparison key={item.id} item={item} />)}</div> : <p>Os casos clínicos serão disponibilizados após autorização e revisão dos materiais.</p>)}
      {!meta && <p>O endereço solicitado não corresponde a uma página deste site.</p>}
    </main>
  </>
}
