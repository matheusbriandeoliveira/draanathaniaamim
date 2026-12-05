import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { readdir, unlink, readFile, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { approvedContent, clinicalCases, experiences } from './src/clinicalContent.js'
import { legalConfig, professional, routeMeta } from './src/siteConfig.js'

function independentPages() {
  let outputRoot
  let building = false
  return {
    name: 'independent-editorial-pages',
    configurePreviewServer(server) {
      server.middlewares.use((request, _response, next) => {
        const url = new URL(request.url, 'http://localhost')
        const route = url.pathname.replace(/\/+$/, '') || '/'
        if (route !== '/' && routeMeta[route]) request.url = `${route}/index.html${url.search}`
        next()
      })
    },
    configResolved(config) { outputRoot = path.resolve(config.root, config.build.outDir); building = config.command === 'build' },
    async closeBundle() {
      if (!building) return
      const html = await readFile(path.join(outputRoot, 'index.html'), 'utf8')
      for (const [route, meta] of Object.entries(routeMeta)) {
        if (route === '/') continue
        const draft = ['/privacidade', '/termos-de-uso', '/politica-de-cookies'].includes(route) && !legalConfig.approved
        const page = html.replace(/<title>[^<]*<\/title>/, `<title>${meta.title} | ${professional.name}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${meta.description}$2`)
          .replace('</head>', `<meta name="robots" content="${draft || route === '/preferencias-de-cookies' ? 'noindex,follow' : 'index,follow'}" /></head>`)
        const directory = path.join(outputRoot, route.slice(1))
        await mkdir(directory, { recursive: true })
        await writeFile(path.join(directory, 'index.html'), page)
      }
    },
  }
}

// Vite also copies public/ files that are not referenced by components.
// Keep pending patient media out of the deployable output as well as the UI.
function approvedPatientMedia() {
  let outputRoot
  return {
    name: 'approved-patient-media',
    apply: 'build',
    configResolved(config) {
      outputRoot = path.resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const mediaGroups = [
        { directory: 'pacientes', sources: approvedContent(experiences, 'experience').flatMap((item) => [item.src, item.cover, item.captions]) },
        { directory: 'antesedepois', sources: approvedContent(clinicalCases, 'case').flatMap((item) => [item.before, item.after]) },
      ]
      for (const { directory, sources } of mediaGroups) {
        const outputDirectory = path.resolve(outputRoot, directory)
        const prefix = `/${directory}/`
        const allowed = new Set(sources.filter((src) => src?.startsWith(prefix)).map((src) => src.slice(prefix.length)))
        const files = await readdir(outputDirectory, { withFileTypes: true }).catch((error) => {
          if (error.code === 'ENOENT') return []
          throw error
        })
        for (const file of files) {
          if (file.isFile() && !allowed.has(file.name)) await unlink(path.join(outputDirectory, file.name))
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), approvedPatientMedia(), independentPages()],
})
