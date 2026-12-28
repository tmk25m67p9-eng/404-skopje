// The site as seen by visitors whose browser differs from ours: an older phone, no JavaScript, another time zone, a tablet on display.
import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { BASE, SLUG, openBuiltSite } from './built-site.mjs'

const site = await openBuiltSite()
after(site.close)
const visit = async (options) => {
  const page = await (await site.context(options)).newPage()
  await page.goto(`${BASE}/index.html`)
  return page
}

test('an iPhone with iOS 15 shows the site', async () => {
  const context = await site.context()
  await context.addInitScript(() => {
    const Pattern = RegExp
    window.RegExp = new Proxy(Pattern, {
      construct(_, [source, flags]) {
        if (/\(\?<[=!]/.test(String(source))) throw new SyntaxError('Invalid regular expression: invalid group specifier name')
        return new Pattern(source, flags)
      },
    })
    for (const name of ['toSorted', 'toReversed', 'toSpliced', 'with']) delete Array.prototype[name]
    delete Object.groupBy
    delete Promise.withResolvers
  })
  const page = await context.newPage()
  for (const address of ['#/', '#/naodi', '#/naodi?id=1']) {
    await page.goto(`${BASE}/index.html${address}`)
    await page.locator('main:not(.fallback) h1').waitFor()
  }
})

test('without JavaScript a visitor is told why, and gets the findings', async () => {
  for (const path of ['index.html', 'apps/budzet/index.html']) {
    const page = await (await site.context({ javaScriptEnabled: false })).newPage()
    await page.goto(`${BASE}/${path}`)
    assert.match(await page.locator('main').innerText(), /JavaScript/)
    const table = await page.locator('main a').first().evaluate((a) => new URL(a.href).pathname)
    assert.ok(existsSync(`dist-${SLUG}${table}`), `${table} is missing`)
  }
})

test('the message stays hidden while the site is loading', async () => {
  const context = await site.context()
  await context.route('**/assets/*.js', (route) => route.abort())
  const page = await context.newPage()
  await page.clock.install()
  await page.goto(`${BASE}/index.html`)
  assert.equal(await page.locator('.fallback').isVisible(), false)
})

test('a date is the same day everywhere', async () => {
  const said = await Promise.all(['America/New_York', 'Europe/Skopje', 'Pacific/Auckland'].map(async (timezoneId) => {
    const footer = (await visit({ timezoneId })).locator('footer')
    await footer.waitFor()
    return (await footer.innerText()).match(/\d{1,2} \p{L}+ 20\d\d/u)?.[0]
  }))
  assert.ok(said[0], 'the footer has a date')
  assert.equal(new Set(said).size, 1, said.join(', '))
})

test('a tablet on display forgets what the last visitor typed, also inside a tool', async () => {
  const context = await site.context(), page = await context.newPage()
  await page.clock.install()
  await page.goto(`${BASE}/index.html?kiosk=1`)
  await page.locator('main:not(.fallback) h1').waitFor()
  await page.goto(`${BASE}/apps/budzet/index.html`)
  await page.locator('.app__body').waitFor()
  await page.evaluate(() => { localStorage.setItem('sa-app-x-reports', 'typed'); localStorage.setItem('sa-lang', 'en') })
  await page.clock.fastForward(60_000)
  assert.equal(await page.evaluate(() => localStorage.getItem('sa-app-x-reports')), 'typed')
  await Promise.all([page.waitForEvent('load'), page.clock.fastForward(130_000)])
  assert.deepEqual(await page.evaluate(() => [localStorage.getItem('sa-app-x-reports'), localStorage.getItem('sa-lang')]), [null, 'en'])
})
