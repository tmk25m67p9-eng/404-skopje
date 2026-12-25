/**
 * Usability proxies, part of `npm run check <town>` (on its own: `npm run check <town> -- --usability-only`).
 * Measured on the real sites, on each site's home page and on the pages that hold the answers of the tasks (kit/tasks/<town>.json).
 * They are measurements, not judgements, and each is written down in kit/tasks/README.md so it can be repeated and argued with.
 * Writes the key "proxies" of src/towns/<town>/usability.json. Playwright's own Chromium; one page at a time, robots.txt obeyed.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { newVisitor, openPage } from './lib/browser.mjs'
import { Crawler, norm } from './lib/crawl.mjs'
import { UA, pace } from './lib/polite.mjs'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
/** The connection used for the load measurement (the widely used "slow 4G" profile of Lighthouse). */
export const SLOW = { latencyMs: 150, downKbps: 1600, upKbps: 750, timeoutMs: 60000 }
const isPdf = (u) => /\.pdf(\?|#|$)/i.test(u)

// ---------------------------------------------------------------- runs inside the page
function measureLayout() {
  const visible = (el) => {
    const r = el.getBoundingClientRect()
    const cs = getComputedStyle(el)
    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0
  }
  // tap targets smaller than 24 x 24 CSS px; a link inside a sentence is exempt (WCAG 2.5.8)
  const targets = [...document.querySelectorAll('a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"]')].filter(visible)
  const inSentence = (a) => {
    if (a.tagName !== 'A' || getComputedStyle(a).display !== 'inline') return false
    let p = a.parentElement
    while (p && getComputedStyle(p).display === 'inline') p = p.parentElement
    if (!p) return false
    const own = [...p.querySelectorAll('a')].reduce((n, x) => n + x.textContent.trim().length, 0)
    return p.textContent.trim().length - own > 20 // real words around the link
  }
  const small = targets.filter((e) => { const r = e.getBoundingClientRect(); return (r.width < 24 || r.height < 24) && !inSentence(e) }).length
  // the text size most of the running text is set in
  const sizes = {}
  for (const el of document.querySelectorAll('p, li, td, dd')) {
    if (!visible(el)) continue
    const own = [...el.childNodes].filter((n) => n.nodeType === 3 || (n.nodeType === 1 && getComputedStyle(n).display === 'inline')).reduce((n, x) => n + x.textContent.trim().length, 0)
    if (own < 20) continue
    const s = Math.round(parseFloat(getComputedStyle(el).fontSize) * 10) / 10
    sizes[s] = (sizes[s] || 0) + own
  }
  const main = Object.entries(sizes).sort((a, b) => b[1] - a[1])[0]
  return {
    viewportMeta: !!document.querySelector('meta[name="viewport"][content*="width"]'),
    layoutWidth: document.documentElement.scrollWidth,
    tapTargets: targets.length, smallTapTargets: small,
    bodyTextPx: Math.round(parseFloat(getComputedStyle(document.body).fontSize) * 10) / 10,
    mainTextPx: main ? +main[0] : null,
  }
}
/** A cookie notice lying over the page is declined (never accepted), as a careful visitor would before using the menu. */
function declineCookies() {
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden' }
  const all = [...document.querySelectorAll('button, a, [role="button"]')].filter((e) => visible(e) && /^(reject( all)?|decline( all)?|deny( all)?|одбиј( ги)?( сите)?|само неопходни)$/i.test(e.textContent.trim()))
  // a notice often has a second, hidden copy of its buttons: press the one that is actually on top, else all of them
  const onTop = all.filter((e) => { const r = e.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return t && (e === t || e.contains(t)) })
  for (const e of onTop.length ? onTop : all) e.click()
  return all.length > 0
}
/** Marks the links that can be seen now (on the screen, not covered), so that links appearing after a tap can be told apart. Returns how many are new. */
function markVisibleLinks(mark) {
  const visible = (el) => {
    const r = el.getBoundingClientRect()
    const cs = getComputedStyle(el)
    return (
      r.width > 0 &&
      r.height > 0 &&
      r.right > 0 &&
      r.left < innerWidth &&
      r.bottom > 0 &&
      r.top < innerHeight &&
      cs.visibility !== 'hidden' &&
      cs.display !== 'none' &&
      +cs.opacity > 0
    )
  }
  let fresh = 0
  for (const a of document.querySelectorAll('a[href]')) {
    if (!visible(a)) continue
    const r = a.getBoundingClientRect(), top = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, r.left + r.width / 2)), r.top + r.height / 2)
    if (top && !(a === top || a.contains(top) || top.contains(a))) continue // something lies over it
    if (!a.dataset.seen) { fresh += 1; if (mark) a.dataset.seen = '1' }
  }
  return fresh
}
/** Is a menu there without tapping anything: three or more links of a navigation block, or a group of four short links together near the top. */
function menuOnScreen() {
  const visible = (el) => {
    const r = el.getBoundingClientRect()
    const cs = getComputedStyle(el)
    return r.width > 0 && r.height > 0 && r.right > 0 && r.left < innerWidth && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0
  }
  const links = [...document.querySelectorAll('a[href]')].filter(
    (a) =>
      !a.closest('main, article') &&
      visible(a) &&
      a.textContent.trim().length > 0 &&
      a.textContent.trim().length < 40 &&
      a.getBoundingClientRect().top + scrollY < 420,
  )
  // links that switch between sister sites are not this site's menu
  const own = links.filter((a) => new URL(a.href, location.href).pathname === location.pathname || a.origin === location.origin).filter((a) => !a.closest('[class*="family"]'))
  const groups = new Map()
  for (const a of own) { const box = a.closest('nav, ul, ol, [class*="menu"], [id*="menu"], tr, table') || a.parentElement; groups.set(box, (groups.get(box) || 0) + 1) }
  return Math.max(0, ...groups.values()) >= 4
}
/** Taps what looks like the menu button: one that says it opens something or is named like one; failing that, a small button without words at the top. */
function openMenu() {
  const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' }
  const named = '[class*="hamburger"], [id*="hamburger"], [class*="burger"], [class*="menu-toggle"], [class*="menu-btn"], [class*="menu-trigger"], [class*="mobile-menu"], [id*="mobile-menu"], [class*="mobile_toggle"], [class*="mobile-toggle"], [class*="navbar-toggle"], [class*="nav-toggle"], [class*="toggler"], [class*="mm-trigger"], [aria-label*="menu" i], [aria-label*="мени" i], #menu-btn'
  // elements named like a menu button first (in page order), then any button that says it opens something
  const cands = [
    ...document.querySelectorAll(named),
    ...document.querySelectorAll('button[aria-expanded="false"], [aria-expanded="false"][aria-controls]'),
  ].filter((x) => !/a11y|accessib|search/i.test(`${x.className} ${x.id}`))
  const seen = new Set()
  // a candidate that can be seen is tapped first, a real button before a box that merely has „menu“ in its name; only if there is none is the visible parent of a hidden one tried
  const button = (y) => (y.matches('button, a, [role="button"]') ? 0 : 1)
  for (const x of [...cands.filter(visible).sort((y, z) => button(y) - button(z)), ...cands.filter((y) => !visible(y))]) {
    const el = visible(x) ? x : [x.parentElement, x.closest('a, button, [role="button"]')].find((y) => y && visible(y))
    if (el && !el.closest('main') && el.getBoundingClientRect().top < 420 && !/a11y|search/i.test(`${el.className}`)) { seen.add(el) }
    if (seen.size) break
  }
  if (!seen.size) {
    const icon = [...document.querySelectorAll('body *')].filter((e) => {
      if (!visible(e)) return false
      const r = e.getBoundingClientRect()
      return (
        r.top >= 0 &&
        r.top < 160 &&
        r.width >= 16 &&
        r.width <= 72 &&
        r.height >= 12 &&
        r.height <= 72 &&
        r.left > innerWidth * 0.6 &&
        !e.textContent.trim() &&
        getComputedStyle(e).cursor === 'pointer' &&
        !e.closest('a[href]:not([href="#"])')
      )
    })[0]
    if (icon) seen.add(icon)
  }
  for (const el of seen) { try { el.click() } catch { /* ignore */ } }
  return seen.size
}
/** At desktop width: the main navigation, its top-level items, a search box, and the fingerprints used for "how many different layouts". */
function measureChrome() {
  const visible = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' }
  const lists = [...document.querySelectorAll('nav ul, [role="navigation"] ul, header ul, ul.menu, .menu > ul')]
    .map((ul) => ({ ul, items: [...ul.children].filter((li) => visible(li) && li.querySelector('a, button')), top: ul.getBoundingClientRect().top + scrollY }))
    .filter((x) => x.items.length >= 3 && x.top < 500 && !x.ul.parentElement.closest('ul'))
    .sort((a, b) => b.items.length - a.items.length)
  // sites without a list in their navigation: the links of the first nav element near the top
  let top = lists[0]?.items.length ?? null, navEl = lists[0]?.ul ?? null
  if (top === null) {
    const nav = [...document.querySelectorAll('nav, [role="navigation"], header')].find((n) => visible(n) && n.querySelectorAll('a[href]').length >= 3)
    if (nav) { top = [...nav.querySelectorAll('a[href]')].filter(visible).length; navEl = nav }
  }
  const sig = (el) => {
    if (!el) return 'none'
    const parts = []
    for (let e = el, i = 0; e && e !== document.body && i < 4; e = e.parentElement, i += 1)
      parts.push(
        e.tagName +
          '.' +
          [...e.classList]
            .filter((c) => !/\d|active|current|open|sticky|scroll/i.test(c))
            .sort()
            .join('.'),
      )
    return parts.join('>')
  }
  const boxes = [...document.querySelectorAll('input[type="search"], input[name="s"], input[name*="search" i], input[placeholder*="пребар" i], input[placeholder*="search" i], form[role="search"] input:not([type="hidden"])')]
  const shown = boxes.find(visible)
  const box = shown || boxes[0]
  return { topLevelItems: top, searchVisible: !!shown, searchOffered: boxes.length > 0, navSignature: sig(navEl), searchSignature: box ? sig(box.closest('form') || box) : null }
}
function phoneFormats(text) {
  // every phone number written on the page, reduced to its shape: digits become 9, so "012 345-678" -> "999 999-999"
  // a Macedonian number: area or mobile code and six digits ("012 345 678", "012/345-678"), or with the country code ("00389 12345 678")
  const found = text.match(/(?<![\d./-])(?:(?:\+389|00389)[\s/-]{0,2}\(?\d{2}\)?[\s/-]{0,2}|\(?0\d{2}\)?[\s/-]{0,3})\d{3}[\s/-]{0,3}\d{3}(?![\d])/g) || []
  return [...new Set(found.map((x) => x.trim().replace(/\d/g, '9').replace(/\s+/g, ' ')))]
}

/** LIX: average sentence length (words) + percentage of words longer than 6 letters. */
export function lix(text) {
  const sentences = text.split(/[.!?…]+(?=\s|$)|\n+/).map((s) => (s.match(/\p{L}{1,}[\p{L}’'-]*/gu) || [])).filter((w) => w.length > 0)
  const words = sentences.flat()
  if (words.length < 50) return null
  const long = words.filter((w) => [...w].length > 6).length
  return { lix: Math.round(words.length / sentences.length + (100 * long) / words.length), words: words.length }
}
export const LIX_BANDS = 'LIX = average words per sentence + share of words longer than six letters. Under 30 very easy, 30-40 easy, 40-50 medium, 50-60 hard, over 60 very hard. The bands were set for Swedish and Latin-script languages: for Macedonian read it as a comparison between pages, not as a grade. A page break between list items or headings counts as the end of a sentence.'

export async function runUsability(slug) {
  const VERSION = 'today' // the real sites; each record names it, so older files still read
  // a town without registered tasks still gets the home page measurements
  const doc = existsSync(`kit/tasks/${slug}.json`) ? JSON.parse(readFileSync(`kit/tasks/${slug}.json`, 'utf8')) : { tasks: [] }
  const own = JSON.parse(readFileSync(`kit/sites/${slug}.json`, 'utf8'))
  const extra = `kit/sites/${slug}-schools.json`
  // a site that refused automatic reading ("refused" in its list) is not asked again
  const sites = [...own, ...(existsSync(extra) ? JSON.parse(readFileSync(extra, 'utf8')).filter((x) => !own.some((y) => y.url === x.url)) : [])].filter((x) => !x.refused)
  const today = new Date().toISOString().slice(0, 10)

  const C = new Crawler({ town: slug, width: 375, fresh: true })
  await C.open()
  const browser = C.browser
  const phone = await newVisitor(browser, { phone: true })
  const desktop = await newVisitor(browser, { viewport: { width: 1280, height: 900 } })

  const visit = async (ctx, url) => {
    const p = await ctx.newPage()
    const r = await openPage(p, url, { timeout: 60000 })
    if (r && r.status() >= 400) { await p.close(); throw new Error(`HTTP ${r.status()}`) }
    await sleep(900)
    return p
  }
  const reload = async (p) => { await pace(p.url(), () => p.reload({ waitUntil: 'load' }).catch(() => {})) }
  /** One load on a slow connection: when the largest piece of content appears, when the page finishes, and how much is downloaded. */
  const slowLoad = async (url) => {
    const ctx = await newVisitor(browser, { phone: true })
    await ctx.addInitScript(() => {
      window.__lcp = 0
      try {
        new PerformanceObserver((l) => {
          for (const e of l.getEntries()) window.__lcp = e.startTime
        }).observe({ type: 'largest-contentful-paint', buffered: true })
      } catch {
        /* not supported */
      }
    })
    const p = await ctx.newPage()
    const cdp = await ctx.newCDPSession(p)
    await cdp.send('Network.enable')
    await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: SLOW.latencyMs, downloadThroughput: (SLOW.downKbps * 1000) / 8, uploadThroughput: (SLOW.upKbps * 1000) / 8 })
    const got = new Map() // request -> bytes over the wire
    let requests = 0
    cdp.on('Network.dataReceived', (e) => { got.set(e.requestId, (got.get(e.requestId) || 0) + (e.encodedDataLength || 0)) })
    cdp.on('Network.loadingFinished', (e) => { got.set(e.requestId, Math.max(e.encodedDataLength || 0, got.get(e.requestId) || 0)) })
    cdp.on('Network.requestWillBeSent', () => { requests += 1 })
    let timedOut = false
    await openPage(p, url, { timeout: SLOW.timeoutMs }).catch(() => { timedOut = true })
    if (!timedOut) await sleep(2500)
    const t = await p.evaluate(() => ({ lcp: window.__lcp, load: performance.getEntriesByType('navigation')[0]?.loadEventEnd || 0 })).catch(() => ({ lcp: 0, load: 0 }))
    await ctx.close()
    const bytes = [...got.values()].reduce((a, b) => a + b, 0)
    return { mainVisibleMs: t.lcp ? Math.round(t.lcp) : null, loadMs: timedOut || !t.load ? null : Math.round(t.load), timedOut, bytes: Math.round(bytes), requests }
  }

  const pages = []
  const chrome = []
  // home pages of every site of the town, and the pages that answer the tasks
  const list = new Map()
  for (const s of sites) list.set(norm(s.url), { site: s.id, url: s.url, kind: 'home', tasks: [] })
  for (const t of doc.tasks) for (const e of [].concat(t.versions[VERSION])) for (const raw of e.targets || []) {
    const url = raw, k = norm(url)
    if (!list.has(k)) list.set(k, { site: e.site, url, kind: 'target', tasks: [] })
    list.get(k).tasks.push(t.id)
  }
  for (const item of list.values()) {
    const rec = { version: VERSION, site: item.site, url: item.url, kind: item.kind, tasks: [...new Set(item.tasks)], checked: today }
    console.log(`${VERSION} ${item.kind.padEnd(6)} ${item.site.padEnd(16)} ${rec.url.slice(0, 70)}`)
    try {
      if (isPdf(item.url)) {
        const d = await C.download(item.url)
        if (d.error) throw new Error(d.error)
        const r = C.pdfText(d.file, 30)
        rec.format = 'pdf'; rec.readability = lix(r.text)
      } else {
        const p = await visit(phone, item.url)
        rec.format = 'html'
        rec.phone = await p.evaluate(measureLayout)
        rec.phone.scrollsSideways = rec.phone.layoutWidth > 376
        rec.phone.frames = await p.evaluate(() => !!document.querySelector('frameset, frame'))
        if (rec.phone.frames) rec.phone.menu = 'not measured: the page is built from frames'
        else {
          // a tap on the menu button that brings up at least three links is a menu; otherwise the menu has to be on the screen already
          if (await p.evaluate(declineCookies)) { rec.phone.cookieNotice = 'a notice covered the page; declined before the menu was tried'; await sleep(700) }
          await p.evaluate(markVisibleLinks, true)
          const clicked = await p.evaluate(openMenu); if (clicked) await sleep(1200)
          const fresh = clicked ? await p.evaluate(markVisibleLinks, false) : 0
          if (fresh >= 3) rec.phone.menu = 'opens with a button'
          else { await reload(p); await sleep(900); await p.evaluate(declineCookies); await sleep(300); rec.phone.menu = (await p.evaluate(menuOnScreen)) ? 'on screen' : 'could not be opened' }
        }
        if (item.kind === 'target') {
          await reload(p); await sleep(500)
          const text = await p.evaluate(() => {
            const m =
              [...document.querySelectorAll('main, article, [role="main"], #content, .entry-content')]
                .filter((e) => e.getBoundingClientRect().height > 0)
                .sort((a, b) => b.innerText.length - a.innerText.length)[0] || document.body
            return m.innerText
          })
          rec.readability = lix(text)
        }
        await p.close()
        rec.load = await slowLoad(item.url)
        if (item.kind === 'home') {
          const d = await visit(desktop, item.url)
          rec.navigation = await d.evaluate(measureChrome)
          let text = await d.evaluate(() => document.body.innerText)
          const contact = await d.evaluate(() => [...document.querySelectorAll('a[href]')].find((a) => /^(контакт|contact|контакти)/i.test(a.textContent.trim()))?.href || null)
          await d.close()
          let contactRead = null
          if (contact) {
            try {
              const c = await visit(desktop, contact)
              text += '\n' + (await c.evaluate(() => document.body.innerText))
              contactRead = contact
              await c.close()
            } catch {
              /* the home page alone */
            }
          }
          chrome.push({ site: item.site, navSignature: rec.navigation.navSignature, searchSignature: rec.navigation.searchSignature, phoneFormats: phoneFormats(text), contactPage: contactRead })
          delete rec.navigation.navSignature; delete rec.navigation.searchSignature
        }
      }
    } catch (e) { rec.error = String(e.message || e).slice(0, 160) }
    pages.push(rec)
  }
  await phone.close(); await desktop.close(); await C.close()

  // consistency across the town's sites: how many different ways the same thing is done
  const consistency = {}
  const read = chrome
  consistency[VERSION] = {
    sitesRead: read.length,
    navigationLayouts: new Set(read.map((x) => x.navSignature)).size,
    searchBoxes: new Set(read.filter((x) => x.searchSignature).map((x) => x.searchSignature)).size,
    sitesWithoutSearchBox: read.filter((x) => !x.searchSignature).length,
    phoneNumberFormats: new Set(read.flatMap((x) => x.phoneFormats)).size,
    phoneFormats: [...new Set(read.flatMap((x) => x.phoneFormats))].sort(),
    checked: today,
  }

  const out = `src/towns/${slug}/usability.json`
  const cur = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : { town: slug, schema: 1, path: [], search: [], people: null }
  const old = cur.proxies && !Array.isArray(cur.proxies) ? cur.proxies : { pages: [], consistency: {} }
  cur.proxies = {
    measured: today,
    conditions: { phone: '375 x 812, touch', desktop: '1280 x 900', slowConnection: SLOW, userAgent: UA },
    lix: LIX_BANDS,
    pages: [...old.pages.filter((p) => p.version !== VERSION), ...pages],
    consistency: { ...old.consistency, ...consistency },
  }
  cur.updated = today
  writeFileSync(out, JSON.stringify(cur, null, 2) + '\n')
  console.log(`\nwrote ${out}: ${pages.length} pages measured${pages.some((p) => p.error) ? `, ${pages.filter((p) => p.error).length} with an error` : ''}`)
  console.log('consistency:', JSON.stringify(consistency))
}
