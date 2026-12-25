// One way to read a website, for every tool of the kit: robots.txt first, one request at a time, a pause. Nothing here goes online.
import { test, after, before } from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { hasBrowser, launchBrowser, newVisitor, openPage } from '../kit/lib/browser.mjs'
import { Crawler } from '../kit/lib/crawl.mjs'
import { certificateNotChecked, exceptionsOf, politeFetch, robotsOk } from '../kit/lib/polite.mjs'

const html = { 'content-type': 'text/html' }, plain = { 'content-type': 'text/plain' }
const SITES = {
  'open.test': { '/robots.txt': [200, 'User-agent: *\nDisallow: /private/', plain], '/': [200, '<title>t</title><main>words</main>', html], '/away': [302, '', { location: 'http://closed.test/' }] },
  'closed.test': { '/robots.txt': [200, 'User-agent: *\nDisallow: /', plain], '/': [200, 'secret', html] },
  'none.test': { '/': [200, '<main>words</main>', html] },
  'late.test': { '/': [200, 'words', plain] },
  'broken.test': { '/robots.txt': [503, '', plain], '/': [200, 'secret', html] },
}
const asked = []
const answer = (address) => {
  const url = new URL(address)
  asked.push({ url: url.href, at: Date.now() })
  if (!SITES[url.hostname]) throw Object.assign(new TypeError('fetch failed'), { cause: { code: 'ENOTFOUND' } })
  return SITES[url.hostname][url.pathname] ?? [404, '', plain]
}
/** Requests to late.test leave less and less late, as on a busy computer: without a pause counted from the answer they would come too close. */
let lateness = 900
const late = async (address) => { if (new URL(address).hostname === 'late.test') await new Promise((r) => setTimeout(r, (lateness = Math.max(0, lateness - 300)))) }
const realFetch = globalThis.fetch
let browser
before(async () => {
  globalThis.fetch = async (address) => { await late(address); const [status, body, headers] = answer(address); return new Response(body, { status, headers }) }
  if (hasBrowser()) browser = await launchBrowser()
})
after(async () => { globalThis.fetch = realFetch; await browser?.close() })
const network = (context) => context.route('**/*', (route) => { const [status, body, headers] = answer(route.request().url()); return route.fulfill({ status, body, headers }) })

const EXPECTED = { 'http://open.test/': true, 'http://open.test/private/x': false, 'http://closed.test/': false, 'http://none.test/': true, 'http://broken.test/': false, 'http://silent.test/': false }

test('robots.txt gives the same answer to a request, a browser page and the crawler', { timeout: 60_000, skip: !hasBrowser() && 'needs a browser: npm run setup' }, async () => {
  mkdirSync('kit/cache', { recursive: true })
  const dir = mkdtempSync('kit/cache/test-')
  const crawler = new Crawler({ town: dir.slice('kit/cache/'.length), fresh: true })
  await crawler.open(); await network(crawler.ctx)
  const visitor = await newVisitor(browser); await network(visitor)
  const page = await visitor.newPage()
  try {
    for (const [url, allowed] of Object.entries(EXPECTED)) {
      assert.equal(await robotsOk(url), allowed, url)
      assert.equal(await politeFetch(url).then(() => true, (e) => !e.robots), allowed, `politeFetch ${url}`)
      assert.equal(await openPage(page, url).then(() => true, (e) => !e.robots), allowed, `openPage ${url}`)
      assert.equal((await crawler.render(url)).blocked === undefined, allowed, `render ${url}`)
      assert.equal((await crawler.download(url)).error !== 'robots.txt', allowed, `download ${url}`)
    }
  } finally { await crawler.close(); await visitor.close(); rmSync(dir, { recursive: true }) }
  assert.deepEqual(asked.filter((a) => /private|closed\.test\/$|broken\.test\/$/.test(a.url)), [], 'a refused address was asked for')
  for (const host of Object.keys(SITES)) {
    const times = asked.filter((a) => new URL(a.url).hostname === host).map((a) => a.at)
    for (const [i, at] of times.slice(1).entries()) assert.ok(at - times[i] >= 1000, `${host}: two requests ${at - times[i]} ms apart`)
  }
})

test('the pause also holds when a request leaves later than it was asked for', async () => {
  const url = 'http://late.test/', page = { url: () => url, goto: async () => { await late(url); answer(url) } }
  await politeFetch(url); await openPage(page, url); await politeFetch(url); await openPage(page, url)
  const times = asked.filter((a) => a.url.startsWith(url)).map((a) => a.at)
  assert.equal(times.length, 5, 'robots.txt once, then four pages')
  for (const [i, at] of times.slice(1).entries()) assert.ok(at - times[i] >= 1000, `two requests ${at - times[i]} ms apart`)
})

test('a redirect to a site that refuses is not followed', async () => {
  await assert.rejects(politeFetch('http://open.test/away'), { robots: true })
})

test('no tool reads a website in a way of its own', () => {
  const own = /(?<![\w.])fetch\(|\.goto\(|chromium\.launch|rejectUnauthorized: false|ignoreHTTPSErrors/
  const allowed = {
    'kit/lib/polite.mjs': 'the shared reader', 'kit/lib/browser.mjs': 'the shared reader, in a browser',
    'kit/check.mjs': 'reads the certificate itself, to report what is wrong with it',
  }
  const tools = readdirSync('kit', { recursive: true }).filter((f) => f.endsWith('.mjs') && !/^(cache|optional)\//.test(f)).map((f) => `kit/${f}`)
  assert.deepEqual(tools.filter((f) => own.test(readFileSync(f, 'utf8')) && !allowed[f]), [])
})

test('an exception holds only for a town that names it, with a date and a reason', () => {
  assert.deepEqual(exceptionsOf('a-new-town'), {})
  assert.equal(certificateNotChecked('https://open.test/'), false)
  for (const town of readdirSync('src/towns')) {
    const { decided, why, ...exceptions } = exceptionsOf(town)
    if (!Object.keys(exceptions).length) continue
    assert.match(decided, /^\d{4}-\d\d-\d\d$/, town)
    assert.ok(why.length > 40, town)
  }
  assert.equal(spawnSync(process.execPath, ['kit/lib/polite-cli.mjs', 'captions', 'a-new-town']).status, 2)
})
