// A link to the site must never run a stranger's code, lead to a stranger's address or show a stranger's words as the site's own.
// Opens a built place, like tests/pages.test.mjs. Run with: npm run test:pages
import { describe, test, after } from 'node:test'
import assert from 'node:assert/strict'
import { BASE, SLUG, openBuiltSite } from './built-site.mjs'

const site = await openBuiltSite()
const context = await site.context()
after(site.close)

const WORDS = 'STRANGER WORDS', BACK = /назад|back/i
const UNKNOWN = ['javascript:window.__ran=1', ' javascript:window.__ran=1', 'java\nscript:window.__ran=1', 'JaVaScRiPt:window.__ran=1//#/naodi', '#/naodi?id=4\njavascript:window.__ran=1',
  'data:text/html,<script>1</script>', 'https://example.com/', '//example.com/', '#/naodi?id=4&x=javascript:1', '#/naodi?id=99999', '#/naodi?id=04', '#/toString', '__proto__', 'constructor', '']

describe('a letter opened from a made-up address', { concurrency: 4 }, () => {
  for (const back of UNKNOWN) {
    test(JSON.stringify(back), async () => {
      const page = await context.newPage()
      await page.goto(`${BASE}/index.html#/prashaj?${new URLSearchParams({ q: 'x', ctx: WORDS, back })}`)
      await page.locator('#q').waitFor()
      const link = page.locator('main a').filter({ hasText: BACK }), count = await link.count(), text = await page.locator('main').innerText()
      if (count) { await link.first().click({ noWaitAfter: true }); await page.waitForTimeout(200) }
      assert.equal(await page.evaluate(() => window.__ran), undefined, 'the code in the link ran')
      assert.equal(count, 0, 'a back link was made from an address the site does not know')
      assert.equal(text.includes(WORDS), false, 'the words in the link are shown as the site’s own')
      await page.close()
    })
  }
})

// the pages that open the letter, each with the words the site itself puts beside the link back. Karpoš has nothing late, so
// #/obvrski/docni is not among its pages: tests/data.test.mjs checks that address, for every place
const FROM = { '#/naodi?id=4': /Наод № 4/, '#/obvrski/zakon': /Што законот бара да биде јавно/, '#/dokumenti/linkovi': /Мртви линкови и нечитливи PDF/ }
describe('a letter opened from a page of the site leads back to it', { concurrency: 4 }, () => {
  for (const [from, words] of Object.entries(FROM)) {
    test(from, { skip: SLUG !== 'karpos' }, async () => {
      const page = await context.newPage()
      await page.goto(`${BASE}/index.html${from}`)
      const ask = page.locator('main a[href*="back="]').first()
      await ask.waitFor({ state: 'attached' })
      await page.goto(`${BASE}/index.html${await ask.getAttribute('href')}`)
      await page.locator('#q').waitFor()
      assert.notEqual(await page.locator('#q').inputValue(), '', 'the letter is filled in')
      assert.match(await page.locator('main').innerText(), words)
      await page.locator('main a').filter({ hasText: BACK }).click()
      await page.waitForURL((u) => u.hash === from)
      await page.close()
    })
  }
})

// the tools were pages of their own until 28 December 2026: links to them, made by others, must open the same screen inside the site
const MOVED = {
  'apps/budzet/?m=karpos': '#/kako-moze/budzet',
  'apps/budzet/index.html?m=karpos#iznos': '#/kako-moze/budzet/iznos',
  'apps/popravi/?m=karpos#prijava/1041': '#/kako-moze/popravi/prijava?id=1041',
  'apps/sovet/?m=karpos&lang=en#odluki': '#/kako-moze/sovet/odluki',
}
describe('the old address of a tool leads to its page', { concurrency: 4 }, () => {
  for (const [from, to] of Object.entries(MOVED)) {
    test(from, { skip: SLUG !== 'karpos' }, async () => {
      const page = await context.newPage()
      await page.goto(`${BASE}/${from}`)
      await page.locator('.app__body').waitFor()
      const now = new URL(page.url())
      assert.deepEqual([now.pathname, now.hash], ['/', to])
      assert.equal(await page.evaluate(() => document.documentElement.lang), from.includes('lang=en') ? 'en' : 'mk')
      assert.match(await page.locator('.toollabel').innerText(), /Алатка прототип|Prototype tool/)
      await page.close()
    })
  }
})
