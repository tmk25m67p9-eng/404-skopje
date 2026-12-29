// Accessibility check of our own built site with axe-core, for the statement on #/za-proektot/pristapnost:  npm run build && npm run a11y
// Opens the pages of the list, a few pages of every place, more pages and the tools of three places, at phone and desktop width.
// Prints each broken rule with an example, script errors, and pages that scroll sideways. It finds only part of the problems.
import { preview } from 'vite'
import { launchBrowser } from '../kit/lib/browser.mjs'
import { readFileSync } from 'node:fs'

const AT_ONCE = 6, PHONE = 375, DESKTOP = 1280
const RULES = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
const AREA_PAGES = [
  '',
  'zakon-za-pristapnost',
  'za-proektot',
  'za-proektot/metod',
  'za-proektot/pristapnost',
  'za-proektot/otvoren-kod',
  'za-proektot/privatnost',
  'za-proektot/vo-vashiot-grad',
  'za-proektot/podatoci',
  'za-proektot/promeni',
  'za-proektot/vo-vashiot-grad/komplet',
]
const EVERY_PLACE = ['', 'dokumenti/sednici', 'naodi', 'naodi?v=fixed', 'naodi?id=1', 'obvrski']
const MORE = ['naodi?v=all', 'obvrski/zakon', 'obvrski/docni', 'obvrski/ucilishta', 'dokumenti', 'kako-moze', 'prashaj', 'za-proektot/promeni']
const TOOLS = ['budzet', 'budzet/iznos', 'budzet/glasaj', 'popravi', 'popravi/karta', 'hartija', 'sovet', 'sovet/odluki']

const { places } = JSON.parse(readFileSync('site.json', 'utf8'))
const inFull = places.slice(0, 3)
const jobs = [
  ...AREA_PAGES.flatMap((page) => [DESKTOP, PHONE].flatMap((width) => ['mk', 'en'].map((lang) => ({ path: `#/${page}`, width, lang })))),
  ...places.flatMap((place) => EVERY_PLACE.map((page) => ({ path: `#/${place}/${page}`, width: PHONE, lang: 'mk' }))),
  ...inFull.flatMap((place) => MORE.map((page) => ({ path: `#/${place}/${page}`, width: PHONE, lang: 'mk' }))),
  ...inFull.flatMap((place) => [...EVERY_PLACE, ...MORE].map((page) => ({ path: `#/${place}/${page}`, width: DESKTOP, lang: 'en' }))),
  ...inFull.flatMap((place) => TOOLS.flatMap((tool) => [{ width: PHONE, lang: 'mk' }, { width: DESKTOP, lang: 'en' }].map((how) => ({ path: `#/${place}/kako-moze/${tool}`, ...how })))),
]

const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8')
const server = await preview({ preview: { port: 4493 }, logLevel: 'error' })
const browser = await launchBrowser()
const broken = new Map(), errors = [], sideways = []

async function check({ path, width, lang }) {
  const where = `${path} ${width} ${lang}`
  const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width, height: 900 }, bypassCSP: true })
  try {
    await context.addInitScript((l) => localStorage.setItem('sa-lang', l), lang)
    const page = await context.newPage()
    page.setDefaultTimeout(9000)
    page.on('pageerror', (e) => errors.push(`${where}: ${e.message}`))
    await page.goto(server.resolvedUrls.local[0] + path)
    await page.waitForSelector('main h1')
    if (await page.evaluate(() => document.documentElement.lang) !== lang) throw new Error(`the page is not in ${lang}`)
    await page.waitForSelector('.app__body, main:not(:has(.toolpage))') // a tool's code comes after its heading
    await page.waitForTimeout(250) // what a page loads after its heading
    await page.evaluate(axe)
    const found = await page.evaluate(
      (values) =>
        window.axe
          .run(document, { resultTypes: ['violations'], runOnly: { type: 'tag', values } })
          .then((r) => r.violations.map((v) => ({ rule: `${v.id} (${v.impact})`, example: v.nodes[0].html.slice(0, 150) }))),
      RULES,
    )
    for (const { rule, example } of found) broken.set(rule, { example, at: [...(broken.get(rule)?.at ?? []), where] })
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) sideways.push(where)
  } catch (e) { errors.push(`${where}: ${e.message.split('\n')[0]}`) } finally { await context.close() }
}

const total = jobs.length
await Promise.all(Array.from({ length: AT_ONCE }, async () => { while (jobs.length) await check(jobs.shift()) }))
await browser.close()

for (const [rule, { example, at }] of broken) console.log(`${rule} on ${at.length} pages, such as ${at.slice(0, 4).join('; ')}\n  ${example}`)
for (const e of errors) console.log(`Error: ${e}`)
for (const p of sideways) console.log(`Scrolls sideways: ${p}`)
const bad = broken.size + errors.length + sideways.length
console.log(`${total} pages opened: ${bad ? `${broken.size} broken rules, ${errors.length} errors, ${sideways.length} pages that scroll sideways` : 'nothing found'}`)
process.exit(bad ? 1 : 0)
