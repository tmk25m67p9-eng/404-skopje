// Opens a built place (Karpoš unless TOWN=slug) at phone width and looks for what a visitor would notice. Run with: npm run test:pages
// For another place: node scripts/build-town.mjs centar && TOWN=centar node --test tests/pages.test.mjs
import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { BASE, SLUG, openBuiltSite } from './built-site.mjs'

const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')
const site = await openBuiltSite()
const context = await site.context()
after(site.close)

const PAGES = [
  '#/',
  '#/naodi',
  '#/naodi?v=all',
  ...(SLUG === 'karpos' ? ['#/naodi?id=4', '#/naodi?id=62'] : ['#/naodi?id=1']),
  '#/obvrski',
  '#/dokumenti',
  '#/dokumenti/sednici',
  ...(SLUG === 'karpos' ? ['#/dokumenti/sednici?id=bbEpz8J-nwg'] : []),
  '#/dokumenti/pari',
  '#/kako-moze',
  ...(SLUG === 'karpos' ? ['#/kako-moze/budzet', '#/kako-moze/budzet/glasaj', '#/kako-moze/sovet', '#/kako-moze/popravi/karta', '#/kako-moze/hartija'] : []),
  '#/za-proektot',
  '#/za-proektot/metod',
  '#/privatnost',
  '#/pristapnost',
  '#/prashaj',
]

for (const address of PAGES) {
  test(address, async () => {
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => { if (/Content Security Policy/.test(m.text())) errors.push(m.text()) })
    await page.goto(`${BASE}/index.html${address}`, { waitUntil: 'networkidle' })
    assert.equal(await page.locator('main h1').count(), 1, 'one main heading')
    const seen = await page.evaluate(() => ({ wide: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1, text: document.querySelector('main').innerText }))
    assert.equal(seen.wide, false, 'the page scrolls sideways')
    assert.doesNotMatch(seen.text, /\bundefined\b|\bNaN\b|\[object Object\]|\$\{/)
    assert.doesNotMatch(await page.locator('main h1').innerText(), /не е пронајдена/, 'the address leads to “not found”')
    await page.evaluate(axe)
    const bad = await page.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } })).violations.map((v) => v.id))
    assert.deepEqual(bad, [], 'accessibility rules')
    assert.deepEqual(errors, [])
    await page.close()
  })
}

test('a visitor is told that most findings were not read by a person', { skip: !JSON.parse(readFileSync('site.json', 'utf8')).area.mostlyUnread }, async () => {
  const page = await context.newPage()
  const says = { mk: /не ги прочитал човек/, en: /have not been read by a person/ }
  for (const lang of ['mk', 'en']) for (const address of ['#/', '#/naodi', '#/naodi?v=all', '#/za-proektot/metod', '#/za-proektot/podatoci', '#/za-proektot/vo-vashiot-grad/komplet']) {
    await page.goto(`${BASE}/index.html?lang=${lang}${address}`, { waitUntil: 'networkidle' })
    assert.match(await page.locator('main').innerText(), says[lang], `${lang} ${address}`)
  }
  await page.close()
})

test('the side menu shows the pages under an item', async () => {
  const page = await context.newPage()
  for (const child of ['prirachnik', 'komplet', 'obrasci']) {
    await page.goto(`${BASE}/index.html#/za-proektot/vo-vashiot-grad/${child}`, { waitUntil: 'networkidle' })
    await page.locator('.aboutnav__btn').click()
    const nav = page.locator('.aboutnav')
    assert.equal(await nav.locator('.aboutnav__sub a').count(), 3)
    assert.equal(await nav.locator(`a[aria-current="page"][href$="/${child}"]`).isVisible(), true, `${child} is marked in the menu`)
  }
  await page.goto(`${BASE}/index.html#/za-proektot/metod`, { waitUntil: 'networkidle' })
  assert.equal(await page.locator('.aboutnav__sub').count(), 0, 'the children stay closed elsewhere')
  await page.close()
})

test('on a phone the menu of the pages about the project stays under the header', async () => {
  const page = await context.newPage()
  await page.goto(`${BASE}/index.html#/za-proektot/metod`, { waitUntil: 'networkidle' })
  await page.evaluate(() => window.scrollTo(0, 1500))
  await page.waitForTimeout(200)
  const gap = () => page.evaluate(() => Math.round(document.querySelector('.aboutnav').getBoundingClientRect().top - document.querySelector('.sm-top').getBoundingClientRect().bottom))
  assert.equal(await gap(), 0)
  await page.locator('.aboutnav__btn').click()
  assert.equal(await page.locator('.aboutnav__list').isVisible(), true)
  assert.equal(await gap(), 0, 'opening the list moves nothing')
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('.aboutnav__list').isVisible(), false)
  await page.close()
})

test('every box on a finding page is framed and headed the same way', async () => {
  const page = await context.newPage()
  // a finding with a warning and notes, and one without
  for (const id of SLUG === 'karpos' ? [1, 4, 62] : [1]) {
    await page.goto(`${BASE}/index.html#/naodi?id=${id}`, { waitUntil: 'networkidle' })
    await page.reload({ waitUntil: 'networkidle' })
    const boxes = await page.locator('.findingpage .bx').evaluateAll((all) => all.map((box) => {
      const icon = box.querySelector('.bx__h svg').getBoundingClientRect(), circle = box.querySelector('.bx__ico').getBoundingClientRect(), s = getComputedStyle(box)
      return {
        look: [
          icon.width,
          icon.height,
          circle.width,
          circle.height,
          getComputedStyle(box.querySelector('.bx__h')).fontSize,
          s.borderRadius,
          s.paddingTop,
          s.borderTopWidth,
          s.borderLeftWidth,
        ].join(' '),
        top: box.getBoundingClientRect().top,
        bottom: box.getBoundingClientRect().bottom,
      }
    }))
    assert.ok(boxes.length >= 3, `finding ${id} has ${boxes.length} boxes`)
    assert.equal(new Set(boxes.map((b) => b.look)).size, 1, `finding ${id}: ${[...new Set(boxes.map((b) => b.look))].join(' | ')}`)
    const gaps = boxes.slice(1).map((b, i) => Math.round(b.top - boxes[i].bottom))
    assert.equal(new Set(gaps).size, 1, `finding ${id} gaps: ${gaps.join(', ')}`)
  }
  await page.close()
})

// transcripts are kept out of the repository (they can name private people), so a fresh clone does not have them
test('no file the site asked for is missing', () => assert.deepEqual(site.missing.filter((m) => existsSync(`public/towns/${SLUG}/transcripts`) || !m.includes('/transcripts/')), []))
