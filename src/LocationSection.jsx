import ClinicMap from './ClinicMap'
import { useRef } from 'react'
import ScrollWords from './ScrollWords'
import { useScrollFade } from './useScrollFade'
import { directionsUrl } from './locationMap'
import './LocationSection.css'
import { professional } from './siteConfig'

function LocationIcon({ type }) {
  return <svg className="location-mobile-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {type === 'pin' ? <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></> : type === 'clock' ? <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></> : type === 'navigation' ? <path d="m21 3-7 18-3-8-8-3Z" /> : <path d="m8 3 3 5-3 2c1.5 3 3 4.5 6 6l2-3 5 3c0 3-2 5-5 5C9 20 4 15 3 8c0-3 2-5 5-5Z" />}
  </svg>
}

export default function LocationSection() {
  const section = useRef(null)
  useScrollFade(section)
  return <section ref={section} className="location-section" id="localizacao" aria-labelledby="location-title">
    <div className="location-layout">
      <div className="location-information">
        <h2 id="location-title"><ScrollWords text="Venha nos" />{' '}<strong><ScrollWords text="conhecer." /></strong></h2>
        <p className="location-description"><ScrollWords text="Um espaço acolhedor em Marília, pensado para que você se sinta à vontade desde o primeiro contato." /></p>
        <div className="location-address location-desktop-details"><p>Endereço</p><address>Rua Quatro de Abril, 735<br /><span>Centro · Marília/SP</span></address></div>
        <dl className="location-details location-desktop-details">
          <div><dt>Segunda a sexta-feira</dt><dd>8h às 20h</dd></div>
          <div><dt>Sábado</dt><dd>8h às 12h</dd></div>
          <div><dt>Domingo</dt><dd>Fechado</dd></div>
          <div><dt>Agendamentos</dt><dd><a href={`tel:${professional.phones[0].number}`}>{professional.phones[0].display}</a></dd></div>
          <div><dt>Contato</dt><dd><a href={`tel:${professional.phones[1].number}`}>{professional.phones[1].display}</a></dd></div>
        </dl>
        <div className="location-mobile-details">
          <div className="location-mobile-group">
            <h3><LocationIcon type="pin" />Endereço</h3>
            <address>Rua Quatro de Abril, 735<br /><span>Centro · Marília/SP</span></address>
          </div>
          <div className="location-mobile-group">
            <h3><LocationIcon type="clock" />Horários de atendimento</h3>
            <dl className="location-mobile-hours">
              <div><dt>Segunda a sexta-feira</dt><dd>8h às 20h</dd></div>
              <div><dt>Sábado</dt><dd>8h às 12h</dd></div>
              <div><dt>Domingo</dt><dd>Fechado</dd></div>
            </dl>
          </div>
          <div className="location-mobile-group">
            <h3><LocationIcon type="phone" />Contatos</h3>
            <dl className="location-mobile-phones">
              {professional.phones.map((phone, index) => <div key={phone.number}><dt>{index === 0 ? 'Agendamentos' : 'Contato'}</dt><dd><a href={`tel:${phone.number}`}>{phone.display}</a></dd></div>)}
            </dl>
          </div>
        </div>
        <div className="location-actions" data-scroll-fade>
          <a className="location-button location-directions" href={directionsUrl} target="_blank" rel="noreferrer"><LocationIcon type="navigation" />Como chegar</a>
        </div>
      </div>
      <ClinicMap />
    </div>
  </section>
}
