// The plain page of each place (scripts/place-pages.mjs): complete, in both languages, and safe to list in a search engine. Run by npm test.
import { test, before } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { LANGS, pathOf, placePages, redirectsOf } from '../scripts/place-pages.mjs'
import { readSite } from '../scripts/site.mjs'
import { withTowns } from '../scripts/towns.mjs'

const BASE = 'https://site.test/'
const site = readSite(), skip = !(site.multi && site.area.address)
let pages = []
before(async () => { if (!skip) pages = await placePages({ site, base: BASE, policy: '', share: '' }) })
const each = (fn) => { for (const p of pages) fn(p, `/${p.path}`) }

test('every place with findings has a page in each language', { skip }, () => {
  assert.deepEqual(pages.map((p) => p.path).sort(), site.places.filter((p) => p.hasData).flatMap((p) => LANGS.map((l) => pathOf(p.slug, l))).sort())
})

test('a page holds every finding once, as the tables do', { skip }, () => each(({ slug, html }, where) => {
  const file = `public/towns/${slug}/data/${slug}-findings.json`
  const ids = [...html.matchAll(/<article id="(\d+)">/g)].map((m) => Number(m[1]))
  assert.ok(ids.length, where)
  assert.equal(new Set(ids).size, ids.length, where)
  if (existsSync(file)) assert.deepEqual([...ids].sort((a, b) => a - b), JSON.parse(readFileSync(file, 'utf8')).findings.map((f) => f.number).sort((a, b) => a - b), `${where}: run npm run export`)
}))

test('another spelling of a name leads to a page that exists, and hides none', { skip }, () => {
  const known = new Set(pages.map((p) => `/${p.path}`)), from = redirectsOf(site).map(([f]) => f)
  for (const [f, to] of redirectsOf(site)) { assert.ok(known.has(to), `${f} → ${to}`); assert.ok(!known.has(f) && !known.has(`${f}/`), f) }
  assert.equal(new Set(from).size, from.length)
})

test('nothing is left blank, and every link leads to a web address, an e-mail address or a page that exists', { skip }, () => each(({ html, path }, where) => {
  assert.doesNotMatch(html, /\bundefined\b|\bNaN\b|\[object Object\]|\$\{|<p>\s*<\/p>|<h3>\s*<\/h3>/, where)
  const known = new Set(['', ...pages.map((p) => p.path)])
  for (const [, href] of html.replace(/<head>[\s\S]*<\/head>/, '').matchAll(/ href="([^"]*)"/g)) {
    if (/^(https?:\/\/|mailto:)/.test(href) || href === '#main') continue
    const url = new URL(href, BASE + path)
    assert.equal(url.origin, new URL(BASE).origin, `${where}: ${href}`)
    if (/^\/towns\/.+-findings\.(csv|json)$/.test(url.pathname)) continue
    assert.ok(known.has(url.pathname.slice(1)), `${where}: ${href}`)
  }
}))

test('a page has no script, one main heading, and a title and description of its own', { skip }, () => {
  each(({ html, path, slug }, where) => {
    assert.equal((html.match(/<script/g) ?? []).length, 1, where)
    JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
    assert.equal((html.match(/<h1/g) ?? []).length, 1, where)
    assert.ok(html.includes(`<link rel="canonical" href="${BASE}${path}" />`), where)
    for (const l of LANGS) assert.ok(html.includes(`hreflang="${l}" href="${BASE}${pathOf(slug, l)}"`), where)
  })
  for (const part of [/<title>(.*?)<\/title>/, /name="description" content="(.*?)"/]) assert.equal(new Set(pages.map((p) => p.html.match(part)[1])).size, pages.length)
})

test('a page says that most findings were not read by a person', { skip: skip || !site.area.mostlyUnread }, () => each(({ html, lang }, where) => {
  assert.match(html, lang === 'mk' ? /не ги прочитал човек/ : /have not been read by a person/, where)
}))

test('the pages about the project stay inside the open place', { skip }, async () => {
  // two places: with one alone the addresses hold no place
  await withTowns(site.places.filter((p) => p.hasData).slice(0, 2).map((p) => p.slug), async ({ slug, load }) => {
    const { linkHref, settle, splitHash } = await load('/src/place.ts'), { redirected } = await load('/src/oldAddresses.ts')
    for (const page of ['za-proektot', 'za-proektot/metod', 'za-proektot/vo-vashiot-grad/komplet', 'privatnost', 'pristapnost']) {
      assert.equal(linkHref(`#/${page}`, slug), `#/${slug}/${page}`, 'a link keeps the place')
      assert.equal(settle(`#/${slug}/${page}`), `#/${slug}/${page}`, 'the address keeps the place')
      assert.equal(splitHash(`#/${slug}/${page}`).page, page)
    }
    assert.equal(redirected(`#/${slug}/komplet`), `#/${slug}/za-proektot/vo-vashiot-grad/komplet`, 'an old address keeps the place')
    assert.equal(redirected('#/komplet'), '#/za-proektot/vo-vashiot-grad/komplet')
  })
})
