// A built place (dist-<town>, Karpoš unless TOWN=slug) opened in a browser and read from disk: no server and no network.
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname } from 'node:path'
import { launchBrowser } from '../kit/lib/browser.mjs'

export const SLUG = process.env.TOWN ?? 'karpos'
export const BASE = 'http://site.test'
const DIST = `dist-${SLUG}`
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
}

/** One browser for a test file. `context(options)` opens a visitor; `missing` collects the files the site asked for and did not get. */
export async function openBuiltSite() {
  const browser = await launchBrowser(), missing = []
  const context = async (options = {}) => {
    const visitor = await browser.newContext({ viewport: { width: 375, height: 812 }, serviceWorkers: 'block', ...options })
    visitor.setDefaultTimeout(10_000)
    await visitor.route('**/*', (route) => {
      const url = new URL(route.request().url())
      if (url.origin !== BASE) return route.abort()
      let path = DIST + decodeURIComponent(url.pathname)
      if (existsSync(path) && statSync(path).isDirectory()) path += '/index.html'
      if (existsSync(path)) return route.fulfill({ status: 200, body: readFileSync(path), contentType: TYPES[extname(path)] ?? 'application/octet-stream' })
      missing.push(url.pathname)
      return route.fulfill({ status: 404, body: '' })
    })
    return visitor
  }
  return { context, missing, close: () => browser.close() }
}
