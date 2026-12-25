/**
 * A polite page reader for the usability kit: renders pages in Playwright's own Chromium (no separately installed Chrome needed), one request at a time,
 * at least 1 second between requests to the same real site, obeying robots.txt, with a plain user agent and no contact details. Pages are cached on disk
 * (kit/cache/<town>/) so a re-run does not touch the servers again; `fresh: true` ignores the cache. Heavy resources (images, video, fonts) are not requested.
 * Pages on this computer (localhost) are not rate-limited and not cached.
 */
import { fileURLToPath } from 'node:url'
import { launchBrowser, newVisitor, openPage } from './browser.mjs'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { isLocal, politeFetch } from './polite.mjs'

const sha = (s) => createHash('sha1').update(s).digest('hex').slice(0, 16)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/** One comparable form of an address: decoded, no scheme, no leading www., no trailing slash, host in lower case. The #fragment is kept (it may name a section). */
export function norm(u) {
  try {
    const x = new URL(u)
    let path = x.pathname
    try { path = decodeURIComponent(path) } catch { /* keep */ }
    let q = x.search
    try { q = decodeURIComponent(q) } catch { /* keep */ }
    let h = x.hash
    try { h = decodeURIComponent(h) } catch { /* keep */ }
    return `${x.hostname.toLowerCase().replace(/^www\./, '')}${path.replace(/\/+$/, '')}${q}${h}`
  } catch { return u }
}
export const baseOf = (u) => u.split('#')[0]

/** The first Python that has pypdf (PYTHON, python3, /usr/bin/python3). */
let PY
export function python() {
  if (PY) return PY
  for (const p of [process.env.PYTHON, '.venv/bin/python', '.venv/Scripts/python.exe', 'python3', '/usr/bin/python3'].filter(Boolean)) {
    if (spawnSync(p, ['-c', 'import pypdf']).status === 0) return (PY = p)
  }
  throw new Error('No Python with pypdf found. Install it with: pip install pypdf (or set PYTHON=/path/to/python)')
}

export class Crawler {
  constructor({ town, width = 375, fresh = false, log = () => {} }) {
    this.town = town; this.width = width; this.fresh = fresh; this.log = log
    this.dir = `kit/cache/${town}`; mkdirSync(this.dir, { recursive: true })
    this.cur = null  // the address now loaded in the page
  }
  async open() {
    this.browser = await launchBrowser()
    this.ctx = await newVisitor(this.browser, { phone: true, viewport: { width: this.width, height: 812 } })
    await this.ctx.route('**/*', (r) => (['image', 'media', 'font'].includes(r.request().resourceType()) ? r.abort() : r.continue()))
    this.page = await this.ctx.newPage()
  }
  async close() { await this.browser?.close() }

  /** The rendered page: { url, finalUrl, title, text (main content), textHash, links: [{href, text, needsMenu}], fetchedAt, error? , blocked? } */
  async render(url) {
    const local = isLocal(url)
    const key = `${this.dir}/p-${sha(url + '|' + this.width)}.json`
    if (!local && !this.fresh && existsSync(key)) return { ...JSON.parse(readFileSync(key, 'utf8')), fromCache: true }
    const base = baseOf(url), hash = url.includes('#') ? url.slice(url.indexOf('#')) : ''
    const p = this.page
    try {
      if (this.cur === base && hash) { await p.evaluate((h) => { location.hash = h }, hash); await sleep(350) }
      else {
        const resp = await openPage(p, base).catch(async (e) => { if (/net::ERR_ABORTED|Timeout/.test(String(e))) return null; throw e })
        this.cur = base
        await sleep(700)
        if (hash) { await p.evaluate((h) => { location.hash = h }, hash); await sleep(350) }
        if (resp && resp.status() >= 400) return { url, finalUrl: p.url(), status: resp.status(), error: `HTTP ${resp.status()}`, links: [], text: '', textHash: '' }
      }
      const out = await p.evaluate(collect)
      const text = out.text.replace(/\s+/g, ' ').trim()
      const rec = { url, finalUrl: p.url(), title: out.title, text: text.slice(0, 60000), textHash: sha(text), links: out.links, fetchedAt: new Date().toISOString().slice(0, 10) }
      if (!local) writeFileSync(key, JSON.stringify(rec))
      return rec
    } catch (e) {
      if (e.robots) return { url, blocked: 'robots.txt', links: [], text: '', textHash: '' }
      return { url, error: String(e.message || e).slice(0, 160), links: [], text: '', textHash: '' }
    }
  }

  /** A file (PDF) fetched once, kept on disk. Returns the local path or null. */
  async download(url) {
    const file = `${this.dir}/f-${sha(url)}.bin`
    if (!this.fresh && existsSync(file)) return { file, fromCache: true, fetchedAt: null }
    try {
      const r = await politeFetch(encodeURI(decodeURI(url)), { ms: 120000 })
      if (!r.ok) return { error: `HTTP ${r.status}` }
      writeFileSync(file, Buffer.from(await r.arrayBuffer()))
      return { file, contentType: r.headers.get('content-type'), fetchedAt: new Date().toISOString().slice(0, 10) }
    } catch (e) { return { error: e.robots ? 'robots.txt' : String(e.message || e).slice(0, 120) } }
  }
  /** Text of a PDF's first pages. */
  pdfText(file, maxPages = 40) {
    const r = spawnSync(python(), [fileURLToPath(new URL('./pdftext.py', import.meta.url)), file, String(maxPages)], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
    try { return JSON.parse(r.stdout) } catch { return { pages: 0, chars: 0, text: '', error: 'no output' } }
  }
}

/** Runs inside the page: what a visitor could click. Menus that open with a button are opened (one extra click) and their links marked needsMenu. */
function collect() {
  const clean = (s) => (s || '').replace(/\s+/g, ' ').trim().slice(0, 90)
  const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' }
  const lastSegment = (a) => { try { return decodeURIComponent(new URL(a.href).pathname.split('/').filter(Boolean).pop() || new URL(a.href).hostname) } catch { return a.href } }
  const label = (a) => clean(a.innerText) || clean(a.getAttribute('aria-label')) || clean(a.title) || clean(a.querySelector('img')?.alt) || (a.querySelector('img') ? `(слика) ${clean(lastSegment(a))}` : clean(lastSegment(a)))
  const skip = (a) => !a.href || /^(javascript|mailto|tel|data):/i.test(a.getAttribute('href') || a.href) || a.getAttribute('href') === '#'
  const first = new Set([...document.querySelectorAll('a[href]')].filter((a) => !skip(a) && visible(a)))
  // the menu button: an element that says it opens something, or is named like a menu button (the icon itself may have no size: then its clickable parent is used)
  const named = '[class*="hamburger"], [id*="hamburger"], [class*="burger"], [class*="menu-toggle"], [class*="menu-btn"], [class*="menu-trigger"], [class*="mobile-menu"], [id*="mobile-menu"], [class*="navbar-toggle"], [class*="nav-toggle"], [class*="toggler"], [class*="mm-trigger"], [aria-label*="menu" i], [aria-label*="мени" i], #menu-btn'
  const cands = [...document.querySelectorAll(`button[aria-expanded="false"], [aria-expanded="false"][aria-controls], ${named}`)]
  const seen = new Set(), toggles = []
  for (const c of cands) {
    const el = visible(c) ? c : [c.parentElement, c.closest('a, button, [role="button"]')].find((x) => x && visible(x))
    if (el && !seen.has(el) && !el.closest('main')) { seen.add(el); toggles.push(el) }
  }
  for (const t of toggles.slice(0, 5)) { try { t.click() } catch { /* ignore */ } }
  const menuBox = 'nav, [role="navigation"], .menu, .sub-menu, .nav, .navigation, .dropdown-menu, header ul, [class*="mobile-menu"], [class*="offcanvas"], [class*="off-canvas"]'
  const links = []
  for (const a of document.querySelectorAll('a[href]')) {
    if (skip(a)) continue
    const vis = visible(a)
    const inMenu = !vis && !!a.closest(menuBox) && !a.closest('main')  // a link inside a menu that is closed until the visitor opens it
    if (!vis && !inMenu) continue
    links.push({ href: a.href, text: label(a), needsMenu: !first.has(a) })
  }
  const main = document.querySelector('main') || document.body
  return { title: document.title, text: main.innerText || '', links }
}
