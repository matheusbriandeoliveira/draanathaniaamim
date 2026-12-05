import assert from 'node:assert/strict'
import { preview } from 'vite'
import { routeMeta } from '../src/siteConfig.js'

const server = await preview({ logLevel: 'silent', preview: { host: '127.0.0.1', port: 0, strictPort: false, open: false } })
const port = server.httpServer.address().port
try {
  for (const [route, meta] of Object.entries(routeMeta)) {
    for (const suffix of route === '/' ? [''] : ['', '/']) {
      const response = await fetch(`http://127.0.0.1:${port}${route}${suffix}`)
      assert.equal(response.status, 200, `${route}${suffix}`)
      const html = await response.text()
      if (route !== '/') assert(html.includes(`<title>${meta.title} |`), `Metadados de ${route}`)
      assert(html.includes('/fonts/montserrat.css'))
      assert(!html.includes('fonts.googleapis.com'))
      const asset = html.match(/src="(\/assets\/[^\"]+\.js)"/)
      assert(asset)
      assert.equal((await fetch(`http://127.0.0.1:${port}${asset[1]}`)).status, 200)
    }
  }
  assert.equal((await fetch(`http://127.0.0.1:${port}/fonts/montserrat.css`)).status, 200)
  console.log('Home e seis rotas: acesso direto, barra final, metadados, JS e fonte local verificados via HTTP.')
} finally {
  await new Promise((resolve) => server.httpServer.close(resolve))
}
