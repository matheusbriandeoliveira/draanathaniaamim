import assert from 'node:assert/strict'
import test from 'node:test'
import { createServer } from 'vite'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

test('initial map markup makes no embedded request; footer exposes working internal destinations', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom' })
  try {
    const { default: ClinicMap } = await server.ssrLoadModule('/src/ClinicMap.jsx')
    const { PrivacyProvider } = await server.ssrLoadModule('/src/PrivacyContext.jsx')
    const map = renderToStaticMarkup(React.createElement(PrivacyProvider, null, React.createElement(ClinicMap)))
    assert(!map.includes('<iframe'))
    assert(!map.includes('<script'))
    assert(map.includes('Ativar Google Maps'))
    const { default: Footer } = await server.ssrLoadModule('/src/Footer.jsx')
    const footer = renderToStaticMarkup(React.createElement(Footer))
    for (const path of ['/privacidade', '/termos-de-uso', '/politica-de-cookies', '/preferencias-de-cookies', '/blog-e-midia']) assert(footer.includes(`href="${path}"`))
    assert(footer.includes('https://api.whatsapp.com/send/?phone=5514991749010'))
  } finally { await server.close() }
})
