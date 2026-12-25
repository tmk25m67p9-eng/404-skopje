#!/usr/bin/env node
/**
 * Site search: for every task, version and search term, what the site's OWN search returns, and where the answer is in it.
 *
 *   npm run tasks:search karpos                      all tasks
 *   npm run tasks:search karpos -- --only=t1
 *   flags: --fresh (ignore the cache)
 *
 * Method: the term is typed as written in the task file. On a real site the results address is the `searchUrl` in kit/sites/<town>.json and the results are
 * the links matching its `searchResults` selector (the result titles), first results page only. A site with no `searchUrl` offers visitors no search:
 * recorded as "search": "none".
 * "position" is the place (1 = first) of the first result that is one of the task's targets; "top3" says whether it is among the first three.
 * A target is matched by address only: a result that merely mentions the answer, or links on to it, does not count.
 * Real sites: one request at a time, at least 1 second apart, robots.txt obeyed, user agent 404-kit/1.0; results cached in kit/cache/.
 * Writes the key "search" of src/towns/<town>/usability.json.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { openPage } from './lib/browser.mjs'
import { Crawler, norm } from './lib/crawl.mjs'

const args = process.argv.slice(2)
const town = args.find((a) => !a.startsWith('--'))
if (!town) { console.error('usage: npm run tasks:search <town> [-- --only=t1 --fresh]'); process.exit(1) }
const flag = (n, d) => (args.find((a) => a.startsWith(`--${n}=`)) || '').split('=')[1] ?? d
const only = flag('only', '') ? flag('only').split(',') : null
const VERSION = 'today' // the real sites; each record names it, so older files still read
const FRESH = args.includes('--fresh')
const doc = JSON.parse(readFileSync(`kit/tasks/${town}.json`, 'utf8'))
const sites = Object.fromEntries(JSON.parse(readFileSync(`kit/sites/${town}.json`, 'utf8')).map((s) => [s.id, s]))
const today = () => new Date().toISOString().slice(0, 10)

const C = new Crawler({ town, width: 375, fresh: FRESH })
await C.open()

/** The links a real site's search lists for a term (first results page). */
async function siteSearch(cfg, term) {
  const url = cfg.searchUrl.replace('{q}', encodeURIComponent(term))
  const key = `${C.dir}/s-${createHash('sha1').update(url + '|' + cfg.searchResults).digest('hex').slice(0, 16)}.json`
  if (!FRESH && existsSync(key)) return JSON.parse(readFileSync(key, 'utf8'))
  const p = C.page
  try {
    const resp = await openPage(p, url, { timeout: 60000 })
    C.cur = null
    await p.waitForTimeout(1000)
    if (resp && resp.status() >= 400) return { error: `HTTP ${resp.status()}` }
    const hrefs = await p.evaluate((sel) => [...new Set([...document.querySelectorAll(sel)].map((a) => a.href).filter(Boolean))], cfg.searchResults)
    const out = { hrefs, checked: today() }
    writeFileSync(key, JSON.stringify(out))
    return out
  } catch (e) { return { error: e.robots ? 'blocked by robots.txt' : String(e.message || e).slice(0, 120) } }
}

const results = []
for (const t of doc.tasks) {
  if (only && !only.includes(t.id)) continue
  for (const e of [].concat(t.versions[VERSION])) {
    const targets = new Set((e.targets || []).map((x) => norm(x)))
    for (const term of e.searchTerms || []) {
      const base = { task: t.id, version: VERSION, site: e.site, term }
      const cfg = sites[e.site]
      if (!cfg?.searchUrl) { results.push({ ...base, search: 'none', top3: false, position: null, results: null, checked: today(), note: cfg?.searchNote || 'the site offers no search' }); continue }
      const r = await siteSearch(cfg, term)
      if (r.error) { results.push({ ...base, search: 'error', top3: false, position: null, results: null, checked: today(), note: r.error }); continue }
      const i = r.hrefs.findIndex((h) => targets.has(norm(h)))
      const row = { ...base, search: 'site', top3: i >= 0 && i < 3, position: i >= 0 ? i + 1 : null, results: r.hrefs.length, checked: r.checked }
      if (!targets.size) row.note = 'no target was found when the tasks were written'
      results.push(row)
      console.log(`${t.id} ${e.site.padEnd(16)} ${term.padEnd(32)} results ${String(r.hrefs.length).padEnd(3)} position ${row.position ?? '-'}`)
    }
  }
}
await C.close()

const out = `src/towns/${town}/usability.json`
const cur = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : { town, schema: 1, path: [], search: [], proxies: [], people: null }
const keyOf = (r) => `${r.task}|${r.version}|${r.site}|${r.term}`
const merged = new Map((cur.search || []).map((r) => [keyOf(r), r]))
for (const r of results) merged.set(keyOf(r), r)
cur.search = [...merged.values()].sort((a, b) => a.task.localeCompare(b.task) || a.version.localeCompare(b.version) || a.site.localeCompare(b.site) || a.term.localeCompare(b.term))
cur.updated = today()
writeFileSync(out, JSON.stringify(cur, null, 2) + '\n')
console.log(`\nwrote ${out}: ${results.length} search results`)
