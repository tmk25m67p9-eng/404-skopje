import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
// @ts-expect-error plain JavaScript, shared with the scripts
import { sitePlugin } from './scripts/site.mjs'
// @ts-expect-error plain JavaScript, shared with the scripts
import { htmlPlugin } from './scripts/html.mjs'

// While developing, src/text must be the same copy the rest of the site uses, not one bundled beforehand: it holds the links of the open
// place. The React plugin asks for it to be bundled, so it is taken off that list.
const textAsSource: Plugin = {
  name: 'text-as-source',
  apply: 'serve',
  config(c) {
    // the scripts (scripts/towns.mjs) bundle nothing beforehand: they would overwrite what a running preview has bundled, and its maps would stay blank
    if (c.server?.middlewareMode) { c.optimizeDeps = { ...c.optimizeDeps, include: [] }; return }
    c.optimizeDeps = { ...c.optimizeDeps, include: [...(c.optimizeDeps?.include ?? []).filter((d) => !d.startsWith('@text/')), 'react/jsx-dev-runtime', 'react/jsx-runtime'], exclude: ['@text/jsx-dev-runtime', '@text/jsx-runtime'] }
  },
}

export default defineConfig({
  // which places the build holds comes from site.json (or VITE_TOWN / VITE_PLACES): scripts/site.mjs
  // JSX goes through src/text, which gives every web address inside a text its own look
  plugins: [react({ jsxImportSource: '@text' }), sitePlugin(), htmlPlugin(), textAsSource],
  resolve: { alias: { '@text': fileURLToPath(new URL('./src/text', import.meta.url)) } },
  base: './',
  build: {
    // browsers from March 2022, the first iPhone version with the <dialog> window that the menu and the search use; see scripts/check-dist.mjs
    target: ['safari15.4', 'chrome99', 'edge99', 'firefox98'],
    chunkSizeWarningLimit: 700, // each town's findings are one file, downloaded only when that town is opened
    // the site, and the old address of each prototype tool (apps/<id>/index.html), which leads to its page in the site
    rollupOptions: { input: [fileURLToPath(new URL('./index.html', import.meta.url)), ...readdirSync(fileURLToPath(new URL('./apps', import.meta.url))).map((a) => fileURLToPath(new URL(`./apps/${a}/index.html`, import.meta.url)))] },
  },
  // If the port is taken the next free one is used, so several copies can run at once.
  server: { port: 4470, strictPort: false, host: '127.0.0.1' },
})
