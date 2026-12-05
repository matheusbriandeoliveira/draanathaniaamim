# React + Vite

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
