// Follows every link of a built place (Karpoš unless TOWN=slug is set) and measures each icon, note, mark and fold-out against
// docs/STYLE-GUIDE.md. Takes about half a minute. Run with: npm run test:style   (add -- en 375 for another language or width)
import { BASE, openBuiltSite } from './built-site.mjs'

const lang = process.argv[2] ?? 'mk', width = Number(process.argv[3] ?? 1200)
const site = await openBuiltSite()
const context = await site.context({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })

/** Runs in the page: everything that breaks the guide, as short sentences. */
function faults() {
  const out = []
  const shown = (e) => e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'
  const at = (e) => {
    const a = []
    for (let n = e; n && n !== document.body && a.length < 3; n = n.parentElement)
      a.unshift(
        n.tagName.toLowerCase() + (typeof n.className?.baseVal === 'string' ? '' : n.className ? `.${String(n.className).split(' ')[0]}` : ''),
      )
    return a.join(' > ')
  }
  const px = (e) => Math.round(e.getBoundingClientRect().width)
  const PALETTE = new Set(['rgb(13, 14, 18)', 'rgb(20, 21, 26)', 'rgb(255, 255, 255)', 'rgb(51, 72, 244)', 'rgb(16, 95, 38)', 'rgb(194, 139, 0)', 'rgb(207, 35, 48)'])
  const GREY_TEXT = new Set(['rgb(90, 92, 100)', 'rgb(88, 108, 136)', 'rgb(74, 77, 87)'])

  for (const s of document.querySelectorAll('svg')) {
    if (!shown(s) || s.closest('.leaflet-container, .sm-art, .sm-art-wrap, [class*="logo"]')) continue
    const size = s.getAttribute('class')?.match(/k-icon--(sm|md|lg|art)/)?.[1]
    if (!size) { if (s.classList.contains('k-icon') || px(s) <= 64) out.push(`an icon without a size at ${at(s.parentElement)}`); continue }
    if (size === 'art') { if (px(s) < 40) out.push(`a drawing only ${px(s)}px at ${at(s.parentElement)}`); continue }
    const want = { sm: 16, md: 20, lg: 40 }[size]
    if (Math.abs(px(s) - want) > 1) out.push(`${size} icon is ${px(s)}px at ${at(s.parentElement)}`)
    const c = getComputedStyle(s).color
    if (!PALETTE.has(c) && !GREY_TEXT.has(c)) out.push(`icon colour ${c} at ${at(s.parentElement)}`)
    if (size === 'lg' && parseFloat(getComputedStyle(s).borderTopLeftRadius) < 20 && !getComputedStyle(s).borderTopLeftRadius.includes('%'))
      out.push(`heading icon without its circle at ${at(s.parentElement)}`)
    if (size === 'sm' && s.closest('button:not(.pill), a.sm-btn, a.utrecht-button')) out.push(`small icon inside a button at ${at(s.parentElement)}`)
  }

  // a notice is one of three, and its icon and tint go together (guide, section 5)
  const KINDS = { note: 'info rgb(255, 255, 255)', care: 'triangle rgb(255, 244, 209)', stop: 'triangle rgb(253, 232, 234)' }
  for (const n of [...document.querySelectorAll('.notice')].filter(shown)) {
    const s = getComputedStyle(n), kind = n.className.match(/notice--(\w+)/)?.[1]
    const look = `${n.querySelector('svg')?.getAttribute('class')?.includes('triangle') ? 'triangle' : 'info'} ${s.backgroundColor}`
    if (look !== KINDS[kind] || s.borderTopLeftRadius !== '16px') out.push(`${kind} notice looks different (${look}) at ${at(n)}`)
    // one tinted notice per block: two in a row are one warning said twice
    if (kind !== 'note' && n.nextElementSibling?.matches('.notice:not(.notice--note)')) out.push(`two tinted notices in a row at ${at(n)}`)
  }

  for (const f of document.querySelectorAll('.fold > summary, .sm-disc > summary, .utrecht-accordion__button')) {
    if (!shown(f)) continue
    const s = getComputedStyle(f, '::after')
    if (!['"+"', '"−"'].includes(s.content) || s.color !== 'rgb(51, 72, 244)') out.push(`fold-out marked ${s.content} ${s.color} at ${at(f)}`)
  }

  for (const e of document.querySelectorAll('body *')) {
    if (!shown(e)) continue
    const s = getComputedStyle(e, '::before')
    // a dot that marks a level or a state (not the line of a timeline, a step number or a bullet in a prototype's chart)
    if (
      s.content === '""' &&
      s.borderTopLeftRadius === '50%' &&
      parseFloat(s.width) <= 20 &&
      !e.closest('.timeline, .trail, .madeby') &&
      Math.round(parseFloat(s.width)) !== 10
    )
      out.push(`dot ${s.width} at ${at(e)}`)
  }

  // a button is one of four, chosen by what is behind it (guide, section 6)
  const BLUE = 'rgb(51, 72, 244)', WHITE = 'rgb(255, 255, 255)', BLACK = 'rgb(13, 14, 18)', GREEN = 'rgb(82, 251, 145)', CLEAR = 'rgba(0, 0, 0, 0)'
  const BUTTONS = [
    ['.sm-btn--blue, .utrecht-button--primary-action', BLUE, WHITE, 'light'],
    ['.sm-btn--line, .utrecht-button--secondary-action', WHITE, BLUE, 'light'],
    ['.utrecht-button--subtle', CLEAR, BLUE, 'light'],
    ['.sm-btn--green', GREEN, BLACK, 'dark'],
  ]
  for (const b of document.querySelectorAll('.sm-btn, .utrecht-button')) {
    if (!shown(b) || b.disabled || b.matches('.sm-btn--done, :hover, :focus-visible') || b.closest('.sm-card:hover')) continue
    const kind = BUTTONS.find(([sel]) => b.matches(sel)), s = getComputedStyle(b)
    if (!kind) { out.push(`a button of no kind at ${at(b)}`); continue }
    if (s.backgroundColor !== kind[1] || s.color !== kind[2]) out.push(`button ${s.backgroundColor} with ${s.color} instead of ${kind[1]} with ${kind[2]} at ${at(b)}`)
    let behind = b.parentElement
    while (behind && getComputedStyle(behind).backgroundColor === CLEAR) behind = behind.parentElement
    const [r, g, bl] = (behind ? getComputedStyle(behind).backgroundColor : WHITE).match(/[\d.]+/g).map(Number)
    const back = (r * 299 + g * 587 + bl * 114) / 1000 < 128 ? 'dark' : 'light'
    if (back !== kind[3]) out.push(`a button for a ${kind[3]} background stands on a ${back} one at ${at(b)}`)
  }

  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) {
    const text = walk.currentNode.textContent, e = walk.currentNode.parentElement
    if (/[✓✔✕✖✗◐▶★⚠]/.test(text) && shown(e) && !e.closest('pre, script, style, .k-ocrpage, .sm-transcript')) out.push(`typed symbol “${text.trim().slice(0, 30)}” at ${at(e)}`)
  }
  return out
}

/** Runs in the page: resolves once nothing in it has changed for a moment and every change of colour has ended. */
const still = () => new Promise((done) => {
  let timer
  const seen = new MutationObserver(() => wait())
  const wait = () => { clearTimeout(timer); timer = setTimeout(() => { seen.disconnect(); Promise.allSettled(document.getAnimations().map((a) => a.finished)).then(done) }, 60) }
  seen.observe(document.body, { childList: true, subtree: true, attributes: true, characterData: true })
  wait()
})
const open = () => { for (const d of document.querySelectorAll('details')) d.open = true; for (const b of document.querySelectorAll('.utrecht-accordion__button[aria-expanded="false"]')) b.click() }
const APPS = ['budzet', 'popravi', 'vesti', 'hartija', 'sovet', 'izvestaj'].map((a) => `apps/${a}/index.html`)
const queue = ['#/', '#/nema-takva-strana', ...APPS], seen = new Set(queue), found = new Map()
let busy = 0, visited = 0

async function worker() {
  const page = await context.newPage()
  for (;;) {
    const r = queue.shift()
    if (r === undefined) { if (!busy) break; await page.waitForTimeout(100); continue }
    busy++
    try {
      const [file, view = ''] = r.split('#'), address = `${BASE}/${file || 'index.html'}?lang=${lang}`
      // within the open page a new part after “#” is enough, as for a visitor who follows a link
      if (page.url().split('#')[0] === address) await page.evaluate((v) => { location.hash = v }, view)
      else await page.goto(view ? `${address}#${view}` : address)
      await page.locator('main:not(.fallback) :is(h1, h2)').first().waitFor()
      await page.evaluate(still)
      await page.evaluate(open)
      await page.evaluate(still)
      const bad = await page.evaluate(faults)
      if (r === '#/') { // the two windows a link cannot reach
        for (const sel of ['.sm-btn--search', '.sm-btn--menu']) {
          const trigger = page.locator(sel)
          if (!(await trigger.isVisible())) continue
          await trigger.click(); await page.waitForTimeout(300); bad.push(...(await page.evaluate(faults))); await page.keyboard.press('Escape'); await page.waitForTimeout(300)
        }
      }
      visited++
      if (r.startsWith('apps/')) {
        const views = await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href').slice(1)).filter((h) => h && h !== 'view-h'))
        for (const v of views) { const k = `${r.split('#')[0]}#${v}`; if (!seen.has(k)) { seen.add(k); queue.push(k) } }
        // things that only appear once something is chosen or entered
        const pick = page.locator('.pick').first()
        if (await pick.count()) { await pick.click(); bad.push(...(await page.evaluate(faults))) }
      }
      for (const b of bad) { if (!found.has(b)) found.set(b, []); found.get(b).push(r) }
      const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')))
      for (const l of links) {
        const i = l.indexOf('#/')
        if (i < 0 || /^https?:/.test(l)) continue
        const k = l.slice(i).replace(/&look=\w+/, '')
        // a few filtered lists stand for all of them: they are the same page with fewer rows
        if (k.startsWith('#/naodi?') && !/id=/.test(k) && [...seen].filter((x) => x.startsWith('#/naodi?') && !/id=/.test(x)).length >= 8) continue
        if (!seen.has(k)) { seen.add(k); queue.push(k) }
      }
    } catch (e) {
      found.set(`could not be read: ${e.message.split('\n')[0]}`, [r])
    }
    busy--
  }
}
await Promise.all(Array.from({ length: 6 }, worker))
await site.close()

console.log(`${visited} pages measured (${lang}, ${width}px).`)
for (const [fault, where] of [...found].sort((a, b) => b[1].length - a[1].length)) console.log(`✗ ${fault}  [${where.length} pages, e.g. ${where[0].slice(0, 60)}]`)
if (found.size) { console.log(`${found.size} kinds of fault.`); process.exit(1) }
console.log('Everything matches docs/STYLE-GUIDE.md.')
