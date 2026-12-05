# React + Vite

## Rodapé, páginas internas e privacidade

Os dados de contato, links profissionais, versão das políticas e pendências estão em `src/siteConfig.js`. O rodapé global aparece imediatamente após o CTA final na Home e também nas páginas internas. Os links Blog & Mídia e Casos clínicos têm páginas próprias, usando somente materiais autorizados: não foi criado feed do Instagram nem blog com artigos fictícios.

Rotas: `/privacidade`, `/termos-de-uso`, `/politica-de-cookies`, `/preferencias-de-cookies`, `/blog-e-midia` e `/casos-clinicos`. O projeto não possuía biblioteca de rotas: usa links normais e seleciona a página pelo caminho. O build gera um `index.html` independente em cada diretório, com título e descrição específicos, para acesso direto e recarga sem depender do fallback SPA. `_redirects` cobre esses caminhos em hospedagem compatível com Netlify/Cloudflare Pages. Em outros provedores, habilitar `index.html` como índice de diretório e preservar `/assets`, `/fonts` e os diretórios gerados. Validar respostas HTTP na hospedagem real; a configuração do servidor não pode ser determinada por este repositório.

### Textos legais e aprovação

`src/legalContent.js` contém versões preliminares adaptadas ao funcionamento atual. `legalConfig.updatedAt` registra a data de redação/revisão efetiva, não a data de cada visita. `legalConfig.approved` está **false**. No desenvolvimento, os textos completos aparecem com aviso de rascunho. No build de produção, as rotas legais mostram o aviso de revisão e o contato; o texto completo fica oculto, com `noindex`, até revisão e aprovação. A página funcional de preferências continua disponível. Esta é uma proteção contra publicação acidental de políticas não aprovadas, não uma indicação de aprovação jurídica do site.

Antes da publicação, resolver `legalConfig.pending`: identidade jurídica do controlador, eventual CNPJ/razão social, canal definitivo de privacidade e encarregado se aplicável, hospedagem e logs, operadores, critérios de retenção, rotinas de atendimento e de saúde, contratos de terceiros e transferências internacionais. Não foram inventados e-mail, CNPJ, encarregado nem prazos para prontuários. O WhatsApp existente é o canal provisório. Depois da revisão, atualizar data/versão conforme necessário e marcar `approved: true`. A autorização de relatos/casos é independente dessa aprovação legal.

Referências para a revisão: [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm) e [Guia de cookies da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais). A redação preliminar não substitui análise jurídica das práticas reais de atendimento.

### Inventário e consentimento efetivo

Auditoria do código em 04/12/2026: não há formulários, login, checkout, Google Analytics, Meta Pixel nem Instagram incorporado. Vídeos e imagens são arquivos locais; links de Instagram e WhatsApp só abrem esses serviços ao clicar. A fonte Montserrat agora é local, em `public/fonts`, com a licença OFL. Não existem chamadas a Google Fonts no HTML.

Há quatro categorias na interface: Essenciais (sempre ativos), Funcionais (Google Maps, inicialmente desativado), Analíticos e Marketing (não instalados; switches desativados). Aceitar todos habilita apenas Funcionais. Para adicionar ferramentas futuramente, implementar o carregamento realmente condicionado à categoria, fazer nova auditoria e atualizar `legalConfig.policyVersion`; não basta habilitar o switch. Não configurar rastreamento de mensagens, dados clínicos, nomes, telefones ou mídias de pacientes.

O banner oferece aceitar, rejeitar e personalizar com destaque equivalente. Não existe aceite por rolagem, navegação ou fechamento. Não reaparece com um registro válido da versão atual. A página de preferências permite alterar ou revogar. O estado é compartilhado entre abas por `storage`; se o navegador impedir persistência, a escolha vale em memória e a interface informa essa limitação.

Antes de consentimento Funcional, `ClinicMap` não monta iframe, canvas da API nem executa o loader Google. Um aviso explica o bloqueio e oferece ativação explícita ou link externo. Mesmo após autorização, o carregamento continua condicionado à proximidade da seção. Revogar desmonta o recurso e recarrega a página para interromper código de terceiros já carregado. Cookies anteriormente gravados no domínio do Google precisam ser removidos nas configurações do navegador/fornecedor; não é tecnicamente possível apagá-los por JavaScript deste domínio.

Armazenamentos próprios identificados (não há gravação de `document.cookie`):

| Registro | Tecnologia | Conteúdo/finalidade | Retenção implementada |
| --- | --- | --- | --- |
| `anathania.privacy.preferences` | localStorage | versão da política, data da escolha e categorias | Até nova escolha/limpeza; versões antigas são ignoradas |
| `anathania.ui.appointment.lastShown` | localStorage | data de exibição do convite | Janela de sete dias; registro expirado removido na próxima verificação |
| `anathania.ui.contact.clicked` | sessionStorage | sinalizador de clique em WhatsApp ou telefone | Sessão do navegador |
| `anathania.ui.arrival` | sessionStorage | início da visita para intervalo mínimo | Sessão do navegador |

Os cookies que Google Maps efetivamente grava precisam de auditoria no domínio/navegadores de produção após autorização. Não foram presumidos nomes ou durações de cookies de terceiros. Os fornecedores de hospedagem também precisam confirmar logs e eventuais cookies de infraestrutura. A política registra essas pendências.

### Convite de agendamento

`AppointmentPopup` é global, mas só exibe na Home. Exige simultaneamente 30 segundos desde o início da visita e pelo menos 90% da rolagem. Bloqueia quando há banner de cookies, página de preferências, outro `dialog[open]`, vídeo em reprodução, aba invisível ou clique prévio em WhatsApp/telefone na sessão. Registra a frequência quando é exibido, não apenas ao fechar, limitando a uma vez a cada sete dias no navegador. Sem armazenamento disponível, o limite persiste apenas na memória da visita.

O modal nativo gerencia contenção de foco e Escape; o componente restaura foco, bloqueia a rolagem e permite fechar também por X, Continuar navegando ou clique no backdrop. O botão de fechamento fica aderente ao topo ao rolar um modal pequeno. Não há autoplay, ofertas, contagem regressiva nem envio de mensagens automático.

### Validação antes de publicar

Executar `npm test`, `npm run build` e `node scripts/verify-built-pages.mjs`. Há testes para persistência/recusa/revogação/versionamento e falha de armazenamento, limites de 30 segundos/90%/sete dias, bloqueios do pop-up, detecção de links de contato, renderização inicial do mapa sem iframe/script e links do rodapé. O teste HTTP de build confere as seis rotas com e sem barra final, metadados, bundle e fonte local. O build gera as páginas com metadados e exclui materiais clínicos pendentes.

Ainda é necessária conferência no navegador/dispositivo e hospedagem reais:

1. Limpar apenas os registros de teste do domínio local e verificar que, antes da escolha e após recusar, Network não apresenta requisições do Maps, Analytics ou Meta Pixel. A fonte deve vir de `/fonts`.
2. Autorizar Funcionais, aproximar a seção do mapa, ativar a interação e testar Google Maps. Revogar em Preferências; conferir recarga, remoção do mapa e ausência de novas requisições. Testar em outra aba e após recarregar. Isso não apaga cookies antigos do Google.
3. Acessar cada rota diretamente, com e sem barra final, recarregar e testar links de header/rodapé, títulos, foco e retorno à Home. Confirmar a aprovação dos textos antes de publicá-los.
4. Para o pop-up: antes de 30 segundos não deve abrir; com 30 segundos e menos de 90% não deve abrir; após ambos, com consentimento resolvido e sem bloqueios, deve abrir. Confirmar que não abre com vídeo tocando, menu/modal aberto, banner ou clique prévio em contato. Testar X, Escape, backdrop e Continuar navegando, contenção e restauração de foco, rolagem e frequência após recarregar.
5. Conferir desktop, tablet, mobile, zoom e preferência de movimento reduzido. Testar o estado sem armazenamento. Validar aprovação e direitos de imagem de cada mídia.

A automação visual desta sessão foi interrompida pela ferramenta Computer Use por não conseguir identificar com segurança a URL do navegador no Windows. Os testes de lógica e renderização não substituem essa conferência de interação e layout.

## Mapa da seção Localização

Sem configuração, o site usa o mapa incorporado do Google Maps, consultando o endereço completo. Nenhuma coordenada foi fixada ou estimada. O carregamento começa quando a seção se aproxima da tela. No mapa incorporado, use “Interagir com o mapa” para ativar a navegação; “Desativar interação” devolve a rolagem normal.

Para habilitar Maps JavaScript API e o marcador personalizado:

1. Copie `.env.example` para `.env.local`. Preencha `VITE_GOOGLE_MAPS_API_KEY` com uma chave própria e `VITE_GOOGLE_MAPS_MAP_ID` com um Map ID JavaScript do mesmo projeto Google Cloud. Reinicie o servidor de desenvolvimento ou gere um novo build após mudar as variáveis. No serviço de hospedagem, configure as duas variáveis no ambiente de build.
2. Ative faturamento, Maps JavaScript API e Geocoding API no Google Cloud. Configure limites de uso e alertas de orçamento conforme o projeto.
3. Na chave, selecione restrição de aplicação **Websites (HTTP referrers)**. Autorize apenas os domínios reais do site, incluindo a versão com `www` se utilizada. Para desenvolvimento, use uma chave separada, restrita aos endereços e portas locais efetivamente usados. Não deixe uma chave sem restrições nem autorize todos os domínios.
4. Nas restrições de API da chave, permita somente **Maps JavaScript API** e **Geocoding API**. A chave de navegador é visível no cliente por definição: as restrições são necessárias; o prefixo `VITE_` não transforma uma chave em segredo. Não coloque credenciais de servidor no frontend nem versione `.env.local`.
5. Crie um estilo cartográfico claro no Google Cloud e associe-o ao Map ID. Use vias brancas, áreas urbanas neutras claras, vegetação suave e rótulos discretos; reduza pontos de interesse comerciais. Preserve ruas e informações úteis à orientação. Com Map ID, a personalização é gerenciada pelo estilo na nuvem, sem aplicar filtros CSS ao mapa ou às atribuições.

O endereço é geocodificado ao carregar o mapa. O código exige uma resposta sem correspondência parcial e confirma rua, número 735 e município de Marília antes de criar o marcador. Se faltar chave ou Map ID, houver erro de autorização/carregamento ou o endereço não for confirmado, a seção usa o mapa incorporado nas mesmas dimensões. O link “Abrir no Maps” permanece disponível.

No modo JavaScript, `gestureHandling: cooperative` e `scrollwheel: false` evitam a captura involuntária da rolagem. Controles e atribuições nativos são preservados. O card flutuante usa apenas texto, conforme solicitado.

Referências oficiais: [carregamento da API](https://developers.google.com/maps/documentation/javascript/load-maps-js-api), [marcadores e Map ID](https://developers.google.com/maps/documentation/javascript/advanced-markers/start), [geocodificação](https://developers.google.com/maps/documentation/javascript/geocoding), [estilos na nuvem](https://developers.google.com/maps/documentation/javascript/cloud-customization), [restrições de chave](https://developers.google.com/maps/api-security-best-practices).

Ordem atual em `App.jsx`: FAQ → Localização → CTA final. A integração com Instagram foi dispensada.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
