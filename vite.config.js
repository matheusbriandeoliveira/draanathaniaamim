import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { readdir, unlink } from 'node:fs/promises'
import path from 'node:path'
import { approvedContent, clinicalCases, experiences } from './src/clinicalContent.js'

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
  plugins: [react(), approvedPatientMedia()],
})
