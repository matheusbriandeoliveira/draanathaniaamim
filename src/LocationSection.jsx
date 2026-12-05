import ClinicMap from './ClinicMap'
import { useRef } from 'react'
import ScrollWords from './ScrollWords'
import { useScrollFade } from './useScrollFade'
import { directionsUrl } from './locationMap'
import './LocationSection.css'
import { professional } from './siteConfig'

export default function LocationSection() {
  const section = useRef(null)
  useScrollFade(section)
  return <section ref={section} className="location-section" id="localizacao" aria-labelledby="location-title">
    <div className="location-layout">
      <div className="location-information">
        <h2 id="location-title"><ScrollWords text="Venha nos" />{' '}<strong><ScrollWords text="conhecer." /></strong></h2>
        <p className="location-description"><ScrollWords text="Um espaço acolhedor em Marília, pensado para que você se sinta à vontade desde o primeiro contato." /></p>
        <div className="location-address" data-scroll-fade><p>Endereço</p><address>Rua Quatro de Abril, 735<br /><span>Centro · Marília/SP</span></address></div>
        <dl className="location-details" data-scroll-fade>
          <div><dt>Segunda a sexta-feira</dt><dd>8h às 20h</dd></div>
          <div><dt>Sábado</dt><dd>8h às 12h</dd></div>
          <div><dt>Domingo</dt><dd>Fechado</dd></div>
          <div><dt>Agendamentos</dt><dd><a href={`tel:${professional.phones[0].number}`}>{professional.phones[0].display}</a></dd></div>
          <div><dt>Contato</dt><dd><a href={`tel:${professional.phones[1].number}`}>{professional.phones[1].display}</a></dd></div>
        </dl>
        <div className="location-actions" data-scroll-fade>
          <a className="location-button location-directions" href={directionsUrl} target="_blank" rel="noreferrer">Como chegar</a>
        </div>
      </div>
      <ClinicMap />
    </div>
  </section>
}
