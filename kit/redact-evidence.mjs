#!/usr/bin/env node
/**
 * Saved copies of pages that show private contact details, with the details covered by solid black boxes (rule of 5 Dec 2026).
 * For the pages a town lists in noScreenshot: opens each one ONCE (robots.txt obeyed, one at a time, at least a second apart),
 * covers every telephone number and e-mail address in the page's text, checks that none is left, and only then saves the picture.
 * The page as it was before covering is never written to disk. A page is left out (fingerprint only, as before) when
 *   - it shows pictures of some size (they may show people),
 *   - its text contains a likely private person's name (kit/examples/first-names-mk.txt), or
 *   - no number or address was found to cover, or one is left after covering.
 * Every picture it saves must still be looked at by a person before the site is published.
 *
 *   node kit/redact-evidence.mjs karpos --list            what would be opened (no request is made)
 *   node kit/redact-evidence.mjs karpos                   open them and save the covered copies
 *   node kit/redact-evidence.mjs --self-test             covering a sample text: one pass, one fail
 */
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { hideClocks, hidePictures, launchBrowser, newVisitor, openPage, quiet, savePicture } from './lib/browser.mjs'
import { withTowns } from '../scripts/towns.mjs'

export const PHONE = String.raw`(?:\+\s?389|\b0)[\d\s\/\-()]{6,22}\d`
export const EMAIL = String.raw`[\w.+\-]+\s?@\s?[\w\-]+(?:\.[\w\-]+)+`
const rx = (f = 'g') => new RegExp(`${PHONE}|${EMAIL}`, f)
/** What would be left of a text after covering: the check that nothing is missed. */
export const cover = (s) => s.replace(rx(), (m) => '█'.repeat(m.length))
/** a run of digits that is not a date or an amount with separators, left over after covering */
export const left = (s) => cover(s) === s && !/(?<![\d.,])\d[\d ]{6,}\d(?![\d.,])/.test(cover(s)) ? 0 : 1

if (process.argv.includes('--self-test')) {
  const ok = 'Општина Карпош, 02.12.2026, 25 страници, 877.326.293 денари'
  const bad = 'Јавете се на 070 123 456 или на someone@example.org'
  if (cover(ok) !== ok) throw new Error('self-test failed: a text with no private details was changed')
  if (cover(bad) === bad || /\d{3}|@/.test(cover(bad))) throw new Error('self-test failed: a telephone number or an address was not covered')
  console.log('self-test passed: the plain text stayed as it was, the number and the address were covered')
  process.exit(0)
}

const slug = process.argv[2]
if (!slug || slug.startsWith('--')) { console.error('usage: node kit/redact-evidence.mjs <town> [--list]'); process.exit(1) }
const FIRST = new Set(readFileSync(new URL('./examples/first-names-mk.txt', import.meta.url), 'utf8').split(/\s+/).filter(Boolean))
const UP = 'А-ШЃЅЈЉЊЌЏ', LO = 'а-шѓѕјљњќџ'
const NAME = new RegExp(`(?<![\\w])([${UP}][${LO}]+)\\s+([${UP}][${LO}]+)`, 'g')
const hasName = (t) => [...t.matchAll(NAME)].some((m) => FIRST.has(m[1]) && !FIRST.has(m[2]) && m[2] !== 'Карпош')

const ONLY = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null
const OUT = `public/towns/${slug}/evidence`
const idx = JSON.parse(readFileSync(`${OUT}/index.json`, 'utf8'))
let noShot = []
await withTowns([slug], ({ TOWN }) => { noShot = TOWN.noScreenshot ?? [] })
const todo = [...new Set(noShot)]
  .map((u) => idx.findings && Object.values(idx.findings).find((r) => r.url === u))
  .filter((r) => r && r.kind === 'page' && !r.redacted && !r.screenshot && (!ONLY || ONLY === r.id))
console.log(`${todo.length} pages listed in noScreenshot are saved as a fingerprint only`)
if (process.argv.includes('--list')) { for (const r of todo) console.log(' ', r.id, r.url.slice(0, 90)); process.exit(0) }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await launchBrowser()
const report = []
try {
  for (const rec of todo) {
    let visitor, outcome
    try {
      // pictures are loaded here, unlike in kit/evidence.mjs: whether the page has any decides if it may be saved
      visitor = await newVisitor(browser, { viewport: { width: 1280, height: 900 }, deviceScaleFactor: 0.5 })
      const page = await visitor.newPage(), resp = await openPage(page, rec.url)
      await quiet(page)
      const text = await page.evaluate(() => document.body.innerText || '')
      const pics = await page.evaluate(
        () =>
          [...document.images].filter((i) => {
            const b = i.getBoundingClientRect()
            return b.width >= 150 && b.height >= 150 && !/logo/i.test(`${i.className} ${i.alt} ${i.src}`)
          }).length,
      )
      if (resp?.status() !== 200) outcome = `left out: HTTP ${resp?.status()}`
      else if (pics) outcome = `left out: ${pics} picture(s) that may show people`
      else if (hasName(text)) outcome = 'left out: the text may name a private person'
      else {
        // no pictures in a saved copy, whatever was decided about them above
        await hidePictures(page)
        await hideClocks(page)
        const n = await page.evaluate((src) => {
          const re = new RegExp(src, 'g'); let n = 0
          const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
          const nodes = []; while (w.nextNode()) nodes.push(w.currentNode)
          for (const t of nodes) {
            if (!re.test(t.nodeValue)) continue; re.lastIndex = 0
            const frag = document.createDocumentFragment(); let last = 0; const s = t.nodeValue
            for (const m of s.matchAll(re)) {
              frag.append(s.slice(last, m.index)); const b = document.createElement('span')
              b.textContent = '█'.repeat(m[0].length); b.style.cssText = 'background:#000;color:#000'; frag.append(b); last = m.index + m[0].length; n++
            }
            frag.append(s.slice(last)); t.replaceWith(frag)
          }
          return n
        }, `${PHONE}|${EMAIL}`)
        const after = await page.evaluate(() => document.body.innerText || '')
        if (!n) outcome = 'left out: nothing to cover was found, so the reason it was left out is not a contact detail'
        else if (left(after)) outcome = 'left out: a number or address is still visible after covering'
        else {
          rec.bytes = await savePicture(page, `${OUT}/${rec.id}.webp`)
          rec.screenshot = `${rec.id}.webp`; rec.redacted = true; rec.pictures = 'removed'; delete rec.screenshotLeftOut
          rec.capturedAt = new Date().toISOString().slice(0, 10); rec.status = resp.status()
          rec.textHash = createHash('sha256').update(text).digest('hex').slice(0, 16); rec.textLength = text.length
          outcome = `saved with ${n} item(s) covered`
        }
      }
    } catch (e) { outcome = `left out: ${String(e.message).slice(0, 100)}` }
    await Promise.race([visitor?.close(), sleep(5000)]).catch(() => {})
    report.push([rec.id, outcome]); console.log(rec.id, outcome)
    await sleep(1500)
  }
} finally { await Promise.race([browser.close(), sleep(10000)]).catch(() => {}) }
writeFileSync(`${OUT}/index.json`, JSON.stringify(idx, null, 2))
console.log(`${report.filter(([, o]) => o.startsWith('saved')).length} saved, ${report.filter(([, o]) => o.startsWith('left')).length} left out`)
