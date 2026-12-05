import { useState } from 'react'
import { usePrivacy } from './PrivacyContext'
import { consentCategories } from './siteConfig'
import { defaultCategories } from './consentStore'

export function CookiePreferences() {
  const { consent, save, storageWarning } = usePrivacy()
  const [selected, setSelected] = useState(consent?.categories ?? defaultCategories())
  const [message, setMessage] = useState('')
  function choose(categories) {
    setSelected(categories)
    save(categories)
    setMessage('Preferências atualizadas. Você pode alterá-las a qualquer momento nesta página.')
  }
  return <div className="cookie-preferences" data-cookie-preferences>
    <p>Os recursos opcionais ficam desativados até sua escolha. Você pode recusar e continuar usando o site e os links de contato.</p>
    {consentCategories.map((category) => {
      const essential = category.id === 'essential'
      return <div className="cookie-category" key={category.id}>
        <div><h2>{category.name}</h2><p id={`cookie-description-${category.id}`}>{category.description}</p></div>
        <label className="cookie-switch"><input type="checkbox" role="switch" aria-label={category.name} aria-describedby={`cookie-description-${category.id}`} checked={essential || (category.active && selected[category.id])} disabled={essential || !category.active} onChange={(event) => setSelected({ ...selected, [category.id]: event.target.checked })} /><span aria-hidden="true" /></label>
      </div>
    })}
    <div className="privacy-actions">
      <button type="button" onClick={() => choose({ ...defaultCategories(), functional: true })}>Aceitar todos</button>
      <button type="button" onClick={() => choose(defaultCategories())}>Rejeitar não essenciais</button>
      <button type="button" onClick={() => choose(selected)}>Salvar preferências</button>
    </div>
    <p role="status">{storageWarning ? 'A escolha vale nesta visita. Seu navegador não permitiu salvar as preferências para a próxima visita.' : message}</p>
    <p className="privacy-small">{consent ? `Última escolha: ${new Date(consent.chosenAt).toLocaleString('pt-BR')}. Versão ${consent.version}.` : 'Nenhuma autorização registrada.'}</p>
  </div>
}

export default function CookieBanner({ preferencesPage = false }) {
  const { consent, save } = usePrivacy()
  if (consent || preferencesPage) return null
  return <aside className="cookie-banner" aria-labelledby="cookie-banner-title" data-cookie-banner>
    <div><h2 id="cookie-banner-title">Sua privacidade importa</h2><p>Utilizamos cookies para garantir o funcionamento do site e, mediante suas preferências, melhorar sua experiência de navegação. Você pode personalizar suas escolhas a qualquer momento.</p><p className="privacy-small"><a href="/privacidade">Política de Privacidade</a> · <a href="/politica-de-cookies">Política de Cookies</a></p></div>
    <div className="privacy-actions">
      <button type="button" onClick={() => save(defaultCategories())}>Rejeitar não essenciais</button>
      <a href="/preferencias-de-cookies">Personalizar</a>
      <button type="button" onClick={() => save({ ...defaultCategories(), functional: true })}>Aceitar todos</button>
    </div>
  </aside>
}
