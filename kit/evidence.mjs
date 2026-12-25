#!/usr/bin/env node
/**
 * Archives the evidence for every finding that cites a public web page: a small screenshot (WebP, half size) of the page as it is today, plus a
 * fingerprint of its text and the HTTP status, written to public/towns/<town>/evidence/ with an index.json. No PDF copies of pages. Documents
 * (PDF, archives) are not downloaded: their address, size and type are recorded. Public pages only, one at a time, at least a second apart,
 * obeying robots.txt (kit/lib/polite.mjs). Needs Chromium (npx playwright install chromium) or Google Chrome.
 *
 *   node kit/evidence.mjs karpos
 *   node kit/evidence.mjs karpos --new        only the addresses with no record yet; earlier captures stay as they were reviewed
 *   node kit/evidence.mjs karpos --try <folder> <address> …     the same capture for any addresses, into any folder, to see what it looks like
 *
 * Re-run it to see whether a page has changed since: the fingerprint differs when its text does.
 * A screenshot keeps whatever the page shows: look at each one and delete any that shows a private person. Then list that page's
 * address in the town file (noScreenshot), so that a later run saves only its fingerprint.
 */
import { mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { hideClocks, hidePictures, launchBrowser, newCopyVisitor, openPage, quiet, savePicture } from './lib/browser.mjs'
import { politeFetch } from './lib/polite.mjs'
import { withTowns } from '../scripts/towns.mjs'

const slug = process.argv[2] || 'karpos'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const within = (ms, work) => Promise.race([work, new Promise((_, no) => setTimeout(() => no(new Error(`no answer in ${ms / 1000} s`)), ms).unref())])

const tryAt = process.argv.indexOf('--try')
let items, OUT
let noShot = new Set()
if (tryAt > 0) {
  OUT = process.argv[tryAt + 1]
  items = process.argv.slice(tryAt + 2).map((href, i) => ({ n: i + 1, href }))
  if (!OUT || !items.length) { console.error('usage: node kit/evidence.mjs <town> --try <folder> <address> …'); process.exit(1) }
} else {
  let f
  let numbered
  await withTowns([slug], async ({ TOWN, load }) => { f = TOWN.findings; noShot = new Set(TOWN.noScreenshot ?? []); ({ numbered } = await load('/src/town/numbered.ts')) })
  if (!f) { console.log('no findings'); process.exit(0) }
  items = numbered(f).map(({ n, item }) => ({ n, href: item.href }))
  OUT = `public/towns/${slug}/evidence`
}
const urls = [...new Set(items.filter((i) => i.href).map((i) => i.href))]
console.log(`${urls.length} distinct addresses for ${items.filter((i) => i.href).length} findings`)

mkdirSync(OUT, { recursive: true })
const browser = await launchBrowser()
const byUrl = {}
const onlyNew = process.argv.includes('--new')
// a blacked-out copy (kit/redact-evidence.mjs) is kept: a new run would replace it with a fingerprint only
if (existsSync(`${OUT}/index.json`)) for (const r of Object.values(JSON.parse(readFileSync(`${OUT}/index.json`, 'utf8')).findings)) if (onlyNew || r.redacted) byUrl[r.url] = r
try {
  for (const url of urls.filter((u) => !byUrl[u])) {
    const id = createHash('sha1').update(url).digest('hex').slice(0, 10)
    const rec = { url, id, capturedAt: new Date().toISOString().slice(0, 10) } // the day only: the hour would show when you work
    const isDoc = /\.(pdf|rar|zip|docx?|xlsx?|jpe?g|png)(\?|$)/i.test(url)
    let visitor
    try {
      if (isDoc) {
        const r = await politeFetch(url, { method: 'HEAD' })
        rec.kind = 'document'; rec.status = r.status; rec.contentType = r.headers.get('content-type'); rec.bytes = Number(r.headers.get('content-length') || 0) || null
      } else {
        // SAME_HOST_ONLY=1: for a site whose pages load scripts from outside addresses, as Butel's do
        visitor = await newCopyVisitor(browser, url, { sameHostOnly: !!process.env.SAME_HOST_ONLY })
        const page = await visitor.newPage()
        const resp = await openPage(page, url)
        if (resp?.status() >= 500) throw new Error(`HTTP ${resp.status()}: the site is down, nothing to save`)
        await quiet(page)
        rec.kind = 'page'; rec.status = resp?.status() ?? null; rec.finalUrl = page.url()
        rec.title = (await page.title()).slice(0, 160)
        const text = await page.evaluate(() => document.body.innerText || '')
        rec.textHash = createHash('sha256').update(text).digest('hex').slice(0, 16); rec.textLength = text.length
        if (noShot.has(url)) rec.screenshotLeftOut = 'the page shows people or personal data'
        else {
          await hidePictures(page)
          rec.pictures = 'removed'
          if (await hideClocks(page)) rec.clock = 'removed'
          rec.bytes = await within(30000, savePicture(page, `${OUT}/${id}.webp`))
          rec.screenshot = `${id}.webp`
        }
      }
    } catch (e) { rec.error = String(e.message).slice(0, 160) }
    await within(5000, visitor?.close() ?? Promise.resolve()).catch(() => {})
    byUrl[url] = rec
    console.log(`${rec.error ? 'FAIL' : 'ok  '} ${rec.kind ?? ''} ${rec.status ?? ''} ${url.slice(0, 90)}${rec.error ? ' :: ' + rec.error : ''}`)
    await sleep(1500)
  }
} finally { await within(10000, browser.close()).catch(() => {}) }

const index = {
  town: slug,
  captured: new Date().toISOString().slice(0, 10),
  note: 'Archive of the pages cited by each finding, captured on the date shown. The finding stands on its source and the steps to check it, not on these files alone.',
  findings: Object.fromEntries(items.filter((i) => i.href && byUrl[i.href] && !byUrl[i.href].error).map((i) => [i.n, byUrl[i.href]])),
}
writeFileSync(`${OUT}/index.json`, JSON.stringify(index, null, 2))
console.log(`wrote ${OUT}/index.json (${Object.keys(index.findings).length} findings with evidence)`)
const shots = Object.values(byUrl).filter((r) => r.screenshot)
if (shots.length) console.log(`${shots.length} screenshots, ${Math.round(shots.reduce((t, r) => t + r.bytes, 0) / 1024)} KB, ${Math.round(shots.reduce((t, r) => t + r.bytes, 0) / shots.length / 1024)} KB each on average`)
