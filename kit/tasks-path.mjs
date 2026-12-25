#!/usr/bin/env node
/**
 * Shortest path: the fewest clicks from where a visitor starts to the page that holds the answer, on the real sites.
 * Method (published before results, see kit/tasks/README.md): the visitor is on a phone (375 px wide); a click is following a link, and opening a menu behind a
 * menu button counts as one click; a section link (#...) is a page of its own only if the main text it shows differs from the page's; the search goes
 * breadth-first (cheapest first) up to 8 clicks and 1,500 pages per start; the answer counts when the target's text contains one of the task's answerText strings.
 *
 *   npm run tasks:path karpos                       all tasks
 *   npm run tasks:path karpos -- --only=t1,t3
 *   flags: --fresh (ignore the cache), --width=375, --depth=8, --max-pages=1500, --dry
 *
 * Real sites are read one request at a time, at least
 * 1 second apart, obeying robots.txt, with the plain user agent 404-kit/1.0; pages are cached in kit/cache/ (not in git).
 * Results are written to src/towns/<town>/usability.json (key "path").
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { Crawler, norm, baseOf } from './lib/crawl.mjs'

const args = process.argv.slice(2)
const town = args.find((a) => !a.startsWith('--'))
if (!town) { console.error('usage: npm run tasks:path <town> [-- --only=t1,t3 --fresh]'); process.exit(1) }
const flag = (n, d) => (args.find((a) => a.startsWith(`--${n}=`)) || '').split('=')[1] ?? d
const has = (n) => args.includes(`--${n}`)
const only = flag('only', '') ? flag('only').split(',') : null
const VERSION = 'today' // the real sites; each record names it, so older files still read
const WIDTH = +flag('width', 375), DEPTH = +flag('depth', 8), MAXP = +flag('max-pages', 1500)
const doc = JSON.parse(readFileSync(`kit/tasks/${town}.json`, 'utf8'))

// jobs: one search per (version, site, start) shared by all tasks that start there
const jobs = new Map()
const results = []
for (const t of doc.tasks) {
  if (only && !only.includes(t.id)) continue
  for (const e of [].concat(t.versions[VERSION])) {
    if (!e.targets?.length) { results.push({ task: t.id, site: e.site, version: VERSION, clicks: null, path: [], answerFormat: 'not-found', reachableByLinks: false, checked: today(), viewport: WIDTH, note: e.note || 'no target was found when the tasks were written' }); continue }
    const start = e.start, key = `${VERSION}|${e.site}|${start}`
    if (!jobs.has(key)) jobs.set(key, { version: VERSION, site: e.site, start, tasks: [] })
    jobs.get(key).tasks.push({ id: t.id, timeSensitive: t.timeSensitive, targets: e.targets, answer: e.answerText.map((s) => s.toLowerCase()) })
  }
}
function today() { return new Date().toISOString().slice(0, 10) }
if (has('dry')) { for (const j of jobs.values()) console.log(j.version, j.site, j.start, j.tasks.map((t) => t.id).join(',')); process.exit(0) }

const log = (m) => console.log(`[${new Date().toTimeString().slice(0, 8)}] ${m}`)
const C = new Crawler({ town, width: WIDTH, fresh: has('fresh'), log })
await C.open()
const isDoc = (u) => /\.(pdf|docx?|xlsx?|pptx?|rar|zip|7z)(\?|#|$)/i.test(u.split('#')[0])
const sameOrigin = (a, b) => { try { return new URL(a).origin === new URL(b).origin } catch { return false } }  // a malformed address on a page is simply not followed
const DATE = /\b(\d{1,2})[./](\d{1,2})[./](20\d\d)\b/

/** Does the target hold the answer? { format, fetchedAt, date } */
async function verify(url, task) {
  if (isDoc(url) && /\.pdf/i.test(url)) {
    const d = await C.download(url)
    if (d.error) return { format: 'not-found', note: `PDF not fetched: ${d.error}`, fetchedAt: null }
    const r = C.pdfText(d.file)
    const t = r.text.toLowerCase()
    if (task.answer.some((a) => t.includes(a))) return { format: 'pdf-text', pages: r.pages, fetchedAt: d.fetchedAt }
    const letters = (r.text.match(/\p{L}/gu) || []).length, cyr = (r.text.match(/[Ѐ-ӿ]/g) || []).length
    if (r.chars < 200 || (letters > 100 && cyr / letters < 0.4)) return { format: 'pdf-scan', note: r.chars < 200 ? 'no text layer' : 'text is garbled', pages: r.pages, fetchedAt: d.fetchedAt }
    return { format: 'not-found', pages: r.pages, note: 'readable text, but none of the answer strings', fetchedAt: d.fetchedAt }
  }
  if (isDoc(url)) return { format: 'not-found', note: 'a file that is not a PDF: text not checked', fetchedAt: null }
  const p = await C.render(url)
  if (p.error || p.blocked) return { format: 'not-found', note: p.error || `blocked by ${p.blocked}`, fetchedAt: p.fetchedAt }
  const t = p.text.toLowerCase()
  if (task.answer.some((a) => t.includes(a))) { const m = p.text.match(DATE); return { format: 'html', fetchedAt: p.fetchedAt, date: m ? m[0] : null } }
  return { format: 'not-found', note: 'page reached, none of the answer strings on it', fetchedAt: p.fetchedAt }
}

for (const job of jobs.values()) {
  log(`${job.version} ${job.site}: ${job.start} (tasks ${job.tasks.map((t) => t.id).join(', ')})`)
  const nodes = new Map() // key -> { url, cost, parent, via, needsMenu, rec }
  const queue = [{ key: norm(job.start), url: job.start, cost: 0 }]
  nodes.set(norm(job.start), { url: job.start, cost: 0, parent: null, via: '', needsMenu: false })
  const done = new Set(), seenText = new Map(), best = new Map(), cand = new Map() // best: task -> {cost, ...}
  for (const t of job.tasks) cand.set(t.id, [])
  let pages = 0, firstErr = null
  const pathOf = (key) => { const out = []; for (let n = nodes.get(key); n && n.parent; n = nodes.get(n.parent)) { out.unshift(n.via); if (n.needsMenu) out.unshift('☰ мени') } return out }
  const finished = (c) => job.tasks.every((t) => best.has(t.id) && best.get(t.id).cost <= c)
  while (queue.length) {
    queue.sort((a, b) => a.cost - b.cost)
    const cur = queue.shift()
    if (done.has(cur.key)) continue
    done.add(cur.key)
    if (finished(cur.cost)) break
    if (pages >= MAXP) { log(`  page limit ${MAXP} reached`); break }
    const rec = await C.render(cur.url)
    pages += 1
    if (rec.error || rec.blocked) { if (cur.cost === 0) { firstErr = rec.error || `blocked by ${rec.blocked}`; break } continue }
    // a #section is a page of its own only if its main text differs from the page's
    const base = norm(baseOf(cur.url))
    if (!cur.url.includes('#')) seenText.set(base, rec.textHash)
    else if (seenText.get(base) === rec.textHash && cur.cost > 0) continue
    if (pages % 25 === 0) log(`  ${pages} pages, cost ${cur.cost}, queue ${queue.length}`)
    for (const l of rec.links) {
      const k = norm(l.href), edge = l.needsMenu ? 2 : 1, cost = cur.cost + edge
      if (k === norm(cur.url) || cost > DEPTH) continue
      for (const t of job.tasks) {
        if (t.targets.some((x) => norm(x) === k)) {
          const prev = cand.get(t.id).find((c) => c.target === l.href)
          if (!prev || cost < prev.cost) {
            const c = { target: l.href, cost, from: cur.key, via: l.text, needsMenu: l.needsMenu }
            cand.set(t.id, [...cand.get(t.id).filter((x) => x.target !== l.href), c])
            const v = await verify(l.href, t); c.v = v
            const ok = cand.get(t.id).filter((x) => x.v?.format && x.v.format !== 'not-found')
            const pick = (ok.length ? ok : cand.get(t.id)).sort((a, b) => a.cost - b.cost)[0]
            // a verified answer is final at its cost; an unverified target only holds the place
            if (ok.length) best.set(t.id, pick)
          }
        }
      }
      if (!nodes.has(k) || nodes.get(k).cost > cost) {
        nodes.set(k, { url: l.href, cost, parent: cur.key, via: l.text, needsMenu: l.needsMenu })
        if (!isDoc(l.href) && sameOrigin(l.href, job.start)) queue.push({ key: k, url: l.href, cost })
      }
    }
  }
  for (const t of job.tasks) {
    const base = { task: t.id, site: job.site, version: job.version, viewport: WIDTH, pagesCrawled: pages }
    if (firstErr) { results.push({ ...base, clicks: null, path: [], answerFormat: 'not-found', reachableByLinks: false, checked: today(), note: `start page not read: ${firstErr}` }); continue }
    const verified = best.get(t.id)
    const any = cand.get(t.id).sort((a, b) => a.cost - b.cost)[0]
    const c = verified || any
    if (!c) { results.push({ ...base, clicks: null, path: [], answerFormat: 'not-found', reachableByLinks: false, checked: today(), note: `no target reached within ${DEPTH} clicks / ${MAXP} pages` }); continue }
    // the menu step of the last click belongs before its link
    const fixed = c.needsMenu ? [...pathOf(c.from), '☰ мени', c.via] : [...pathOf(c.from), c.via]
    const r = { ...base, clicks: c.cost, path: fixed, answerFormat: c.v?.format || 'not-found', reachableByLinks: true, target: c.target, checked: c.v?.fetchedAt || today() }
    if (t.timeSensitive && c.v?.date) r.answerDate = c.v.date
    if (c.v?.pages) r.pdfPages = c.v.pages
    if (c.v?.note) r.note = c.v.note
    results.push(r)
    log(`  ${t.id}: ${r.clicks} clicks · ${r.answerFormat} · ${fixed.join(' > ')}`)
  }
}
await C.close()

// merge into src/towns/<town>/usability.json
const out = `src/towns/${town}/usability.json`
mkdirSync(`src/towns/${town}`, { recursive: true })
const cur = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : { town, schema: 1, path: [], search: [], proxies: [], people: null }
const keyOf = (r) => `${r.task}|${r.version}|${r.site}`
const merged = new Map((cur.path || []).map((r) => [keyOf(r), r]))
for (const r of results) merged.set(keyOf(r), r)
cur.path = [...merged.values()].sort((a, b) => a.task.localeCompare(b.task) || a.version.localeCompare(b.version) || a.site.localeCompare(b.site))
cur.updated = today()
writeFileSync(out, JSON.stringify(cur, null, 2) + '\n')
console.log(`\nwrote ${out}: ${results.length} results`)
console.log('task  version  site              clicks  format      reachable  path')
for (const r of results) console.log(`${r.task.padEnd(5)} ${r.version.padEnd(8)} ${r.site.padEnd(17)} ${String(r.clicks ?? '-').padEnd(7)} ${r.answerFormat.padEnd(11)} ${String(r.reachableByLinks).padEnd(10)} ${r.path.join(' > ').slice(0, 80)}${r.note ? '  [' + r.note.slice(0, 60) + ']' : ''}`)
