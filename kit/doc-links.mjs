#!/usr/bin/env node
/**
 * Which of the files a municipality's own site links to do not open. Reads the site's pages and news posts through its public WordPress
 * interface (100 per request), collects every link to a document file (pdf, Word, Excel, archives, pictures of scans), and opens each
 * address once with a HEAD request (a GET asking for the first byte where HEAD is refused). Nothing is downloaded. One request at a time,
 * at least a second apart, robots.txt obeyed (kit/lib/polite.mjs). Results are kept in a progress file so a run can be resumed.
 *
 *   node kit/doc-links.mjs karpos <out-folder>            collect and open; writes <out-folder>/links.json
 *   node kit/doc-links.mjs karpos <out-folder> --collect  only list the links (no file is opened)
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { politeFetch } from './lib/polite.mjs'

const [slug, OUT] = process.argv.slice(2)
if (!slug || !OUT) { console.error('usage: node kit/doc-links.mjs <town> <out-folder> [--collect]'); process.exit(1) }
mkdirSync(OUT, { recursive: true })
const SITE = JSON.parse(readFileSync(`src/towns/${slug}/card.json`, 'utf8')).site.replace(/\/$/, '')
const FILE = /\.(pdf|docx?|xlsx?|pptx?|odt|ods|rar|zip|7z|jpe?g|png)(\?|#|$)/i
const PROG = `${OUT}/links.json`
const state = existsSync(PROG) ? JSON.parse(readFileSync(PROG, 'utf8')) : { site: SITE, collected: null, links: {} }
const save = () => writeFileSync(PROG, JSON.stringify(state))
const decode = (s) => s.replace(/&#038;|&amp;/g, '&').replace(/&#8211;/g, '–').replace(/&nbsp;/g, ' ').replace(/<[^>]+>/g, '').trim()

if (!state.collected) {
  const found = {} // url -> { title, page, pageUrl, kind }
  for (const kind of ['pages', 'posts']) {
    for (let n = 1; ; n++) {
      const r = await politeFetch(`${SITE}/wp-json/wp/v2/${kind}?per_page=100&page=${n}&_fields=link,title,content`)
      if (r.status === 400) break
      if (!r.ok) { console.log(kind, n, 'HTTP', r.status); break }
      const rows = await r.json()
      for (const p of rows) {
        const html = p.content?.rendered ?? ''
        for (const m of html.matchAll(/<a\s[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
          let u; try { u = new URL(decode(m[1]).replace(/ /g, '%20'), SITE).href.replace(/#.*$/, '') } catch { continue }
          if (!/^https?:/.test(u) || !FILE.test(u)) continue
          found[u] ??= { title: decode(m[2]).slice(0, 120), page: kind === 'posts' ? 'post' : decode(p.title?.rendered ?? ''), pageUrl: p.link }
        }
      }
      console.log(kind, 'page', n, rows.length, 'rows;', Object.keys(found).length, 'file links so far')
      if (rows.length < 100) break
    }
  }
  state.collected = new Date().toISOString().slice(0, 10)
  for (const [u, f] of Object.entries(found)) state.links[u] = { ...f }
  save()
}
const all = Object.keys(state.links)
console.log(all.length, 'distinct file links')
if (process.argv.includes('--collect')) process.exit(0)
let done = 0
for (const u of all) {
  const L = state.links[u]
  if (L.status !== undefined || L.error) continue
  try {
    let r = await politeFetch(u, { method: 'HEAD', ms: 25000 })
    if (r.status === 405 || r.status === 403 || r.status === 501) { r = await politeFetch(u, { headers: { range: 'bytes=0-0' }, ms: 25000 }); await r.body?.cancel() }
    L.status = r.status; L.type = r.headers.get('content-type'); L.bytes = Number(r.headers.get('content-length') || 0) || null
  } catch (e) { L.error = e.robots ? 'refused' : /abort|timeout/i.test(e.name + e.message) ? 'timed out' : String(e.message).slice(0, 80) }
  if (++done % 25 === 0) { save(); console.log(done, 'opened of', all.length) }
}
save()
const c = Object.values(state.links)
console.log(
  'opened',
  c.filter((l) => l.status && l.status < 400).length,
  '404/410',
  c.filter((l) => l.status === 404 || l.status === 410).length,
  'other errors',
  c.filter((l) => l.error || (l.status >= 400 && l.status !== 404 && l.status !== 410)).length,
)
