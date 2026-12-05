export const professional = {
  name: 'Dra. Anathania Amim', fullName: 'Anathania Amim', occupation: 'Cirurgiã-dentista', registration: 'CRO-SP 142619',
  city: 'Marília', state: 'SP', address: 'Rua Quatro de Abril, 735, Centro, Marília, SP, Brasil',
  logo: '/logotipo.png', photo: '/foto-2.png',
  phones: [{ display: '(14) 99765-6912', number: '+5514997656912' }, { display: '(14) 99163-3835', number: '+5514991633835' }],
  whatsapp: 'https://wa.me/5514997656912', instagram: 'https://www.instagram.com/dra.anathania_amim/',
  appointment: 'https://wa.me/5514997656912?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta.',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=Rua+Quatro+de+Abril+735+Centro+Marilia+SP',
}

export const legalConfig = {
  updatedAt: '2026-12-04', policyVersion: '2026-12-04.1', approved: false,
  privacyContact: professional.whatsapp,
  pending: [
    'Confirmar a identidade jurídica do controlador; CNPJ e razão social não foram informados.',
    'Confirmar o canal definitivo de privacidade e eventual encarregado; usado provisoriamente o WhatsApp de atendimento.',
    'Confirmar provedor de hospedagem, registros técnicos, operadores e critérios de retenção.',
    'Confirmar práticas de prontuário, atendimento por WhatsApp, compartilhamentos e transferências internacionais.',
    'Auditar cookies de terceiros no domínio e nos navegadores de produção após consentimento ao Google Maps.',
    'Revisar juridicamente e aprovar políticas e termos antes de publicar seus textos completos.',
  ],
}

export const storageKeys = {
  consent: 'anathania.privacy.preferences', popup: 'anathania.ui.appointment.lastShown',
  contact: 'anathania.ui.contact.clicked', arrival: 'anathania.ui.arrival',
}
export const consentCategories = [
  { id: 'essential', name: 'Essenciais', active: true, description: 'Preferências de privacidade e controles locais da interface. Sempre ativos; não identificam pacientes nem são usados para publicidade.' },
  { id: 'functional', name: 'Funcionais', active: true, description: 'Permitem carregar o Google Maps incorporado ou sua API. Sem autorização, o endereço e o link externo continuam disponíveis.' },
  { id: 'analytics', name: 'Analíticos', active: false, description: 'Não utilizados. Google Analytics e outras ferramentas de análise não estão instalados.' },
  { id: 'marketing', name: 'Marketing', active: false, description: 'Não utilizados. Meta Pixel e rastreadores publicitários não estão instalados.' },
]
export const routeMeta = {
  '/': { title: 'Dra. Anathania Amim | Cirurgiã-Dentista', description: 'Odontologia estética em Marília com cuidado individualizado. Conheça a Dra. Anathania Amim e agende sua avaliação.' },
  '/privacidade': { title: 'Política de Privacidade', description: 'Informações sobre privacidade e dados pessoais no site da Dra. Anathania Amim.' },
  '/termos-de-uso': { title: 'Termos de Uso', description: 'Condições de utilização e finalidade informativa do site da Dra. Anathania Amim.' },
  '/politica-de-cookies': { title: 'Política de Cookies', description: 'Tecnologias de armazenamento e controle do Google Maps neste site.' },
  '/preferencias-de-cookies': { title: 'Preferências de Cookies', description: 'Aceite, rejeite ou altere suas preferências de privacidade.' },
  '/blog-e-midia': { title: 'Blog & Mídia', description: 'Conteúdos de mídia da Dra. Anathania Amim.' },
  '/casos-clinicos': { title: 'Casos clínicos', description: 'Casos clínicos autorizados e revisados da Dra. Anathania Amim.' },
}
